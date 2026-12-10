/** E-mail, ktorý sa na úzkom displeji zalomí za zavináčom, nie uprostred domény. */
export default function EmailText({ email }: { email: string }) {
  const at = email.indexOf('@');
  if (at < 0) return <>{email}</>;
  return <>{email.slice(0, at + 1)}<wbr />{email.slice(at + 1)}</>;
}
