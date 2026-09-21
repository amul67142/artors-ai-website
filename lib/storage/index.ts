import "server-only";
import { randomBytes } from "node:crypto";
import { mkdir, readFile, writeFile, unlink } from "node:fs/promises";
import path from "node:path";
import { extname } from "node:path";
import { eq } from "drizzle-orm";
import { getDb, schema } from "@/lib/db";

/**
 * Media storage — docs/ADMIN.md §5.
 *
 * Bytes live in the `media` table. They used to live on disk under
 * UPLOAD_DIR, which sits inside the app folder — and Hostinger replaces that
 * folder on every deploy, so each upload survived only until the next push.
 * The database is the one store a deploy never touches.
 *
 * Disk is kept as a fallback only: for local dev without DATABASE_URL, and
 * so files written before the switch still serve on the machine that has
 * them. Bytes are served back through /api/media/[key] either way.
 */

const ALLOWED: Record<string, string> = {
  "image/png": ".png",
  "image/jpeg": ".jpg",
  "image/webp": ".webp",
  "image/svg+xml": ".svg",
  "image/avif": ".avif",
};

export const MAX_BYTES = 4 * 1024 * 1024;

const KEY_RE = /^[a-f0-9]{24}(\.[a-z0-9]{1,5})?$/i;

function root(): string {
  return path.resolve(process.cwd(), process.env.UPLOAD_DIR || ".uploads");
}

/** Rejects anything that could escape the upload directory. */
function resolveKey(key: string): string {
  if (!KEY_RE.test(key)) throw new Error("bad key");
  const full = path.resolve(root(), key);
  if (!full.startsWith(root() + path.sep)) throw new Error("bad key");
  return full;
}

function mimeFor(key: string): string {
  const ext = extname(key).toLowerCase();
  return Object.entries(ALLOWED).find(([, e]) => e === ext)?.[0] ?? "application/octet-stream";
}

export type StoredFile = { key: string; url: string; mimeType: string; bytes: number };

export async function put(file: File): Promise<StoredFile> {
  const ext = ALLOWED[file.type];
  if (!ext) throw new Error(`Unsupported file type: ${file.type || "unknown"}`);
  if (file.size > MAX_BYTES) throw new Error(`File is larger than ${MAX_BYTES / 1024 / 1024} MB`);

  const key = randomBytes(12).toString("hex") + ext;
  const body = Buffer.from(await file.arrayBuffer());

  const db = getDb();
  if (db) {
    // No catch: if the row fails, the upload fails. Reporting success for a
    // file that will 404 is exactly the bug this replaces.
    await db.insert(schema.media).values({
      key,
      filename: file.name.slice(0, 240),
      mimeType: file.type,
      bytes: file.size,
      data: body,
    });
  } else {
    await mkdir(root(), { recursive: true });
    await writeFile(resolveKey(key), body);
  }

  return { key, url: `/api/media/${key}`, mimeType: file.type, bytes: file.size };
}

export async function get(key: string): Promise<{ body: Buffer; mimeType: string } | null> {
  if (!KEY_RE.test(key)) return null;

  const db = getDb();
  if (db) {
    const [row] = await db
      .select({ data: schema.media.data, mimeType: schema.media.mimeType })
      .from(schema.media)
      .where(eq(schema.media.key, key))
      .limit(1);
    if (row?.data) return { body: Buffer.from(row.data), mimeType: row.mimeType };
  }

  try {
    return { body: await readFile(resolveKey(key)), mimeType: mimeFor(key) };
  } catch {
    return null;
  }
}

export async function remove(key: string): Promise<void> {
  if (!KEY_RE.test(key)) return;
  const db = getDb();
  if (db) await db.delete(schema.media).where(eq(schema.media.key, key)).catch(() => {});
  await unlink(resolveKey(key)).catch(() => {});
}

/** "/api/media/abc123.png" -> "abc123.png". Returns null for external URLs. */
export function keyFromUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  const m = /^\/api\/media\/([a-f0-9]{24}(?:\.[a-z0-9]{1,5})?)$/i.exec(url);
  return m ? m[1] : null;
}
