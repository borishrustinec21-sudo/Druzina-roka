type Props = { num?: string; children: string; tone?: 'night' | 'paper' };

/** Malý nadpis nad sekciou: číslo, čiarka trasy a text (napr. „01 — Ako to funguje“). */
export default function Label({ num, children, tone = 'paper' }: Props) {
  return <p className={`label label--${tone}`}>
    {num && <span className="label-num">{num}</span>}
    <span className="label-trail" aria-hidden="true" />
    <span>{children}</span>
  </p>;
}
