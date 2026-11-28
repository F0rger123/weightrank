/** Stable 6-character friend code from the account id. */
export function friendCodeFor(uid: string): string {
  const A = "23456789ABCDEFGHJKMNPQRSTVWXYZ";
  let h = 2166136261;
  for (let i = 0; i < uid.length; i++) h = Math.imul(h ^ uid.charCodeAt(i), 16777619) >>> 0;
  let out = "";
  for (let i = 0; i < 6; i++) {
    out += A[h % A.length];
    h = (Math.floor(h / A.length) ^ Math.imul(h, 2654435761)) >>> 0;
  }
  return out;
}
