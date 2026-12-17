/**
 * Finds the logo for a client named in a result or a case study.
 *
 * Names rarely match exactly: a case study is filed under the project
 * ("Eldeco Skywalk") while the logo is filed under the company ("Eldeco").
 * So a mark matches when either name contains the other. Plain function, safe
 * to call on the server or in the browser.
 */
export type NamedLogo = { name: string; logoUrl: string | null };

/**
 * Projects whose stored name is not the name the owner wants shown.
 * Key: stored name, lower case. Value: the name to display, which also
 * decides whose logo is used (it contains the client name, "Advitya").
 * Owner instruction, 2026-12-11: show this project as Advitya Techno Park,
 * with the Advitya logo.
 */
const DISPLAY_NAMES: Record<string, string> = {
  "narendra technopark": "Advitya Techno Park",
};

/** The name to show for a client or project. */
export function clientLabel(clientName: string | null | undefined): string | null {
  if (!clientName) return null;
  return DISPLAY_NAMES[clientName.trim().toLowerCase()] ?? clientName;
}

export function logoForClient(marks: NamedLogo[], clientName: string | null | undefined): string | null {
  if (!clientName) return null;
  const wanted = (clientLabel(clientName) ?? clientName).trim().toLowerCase();
  if (!wanted) return null;
  const hit = marks.find((m) => {
    if (!m.logoUrl) return false;
    const have = m.name.trim().toLowerCase();
    return have.length > 2 && (wanted.includes(have) || have.includes(wanted));
  });
  return hit?.logoUrl ?? null;
}
