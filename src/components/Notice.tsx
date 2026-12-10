type Props = { children: string; tone?: 'night' | 'paper' };

/** Krátke upozornenie, napr. že termíny ešte nie sú potvrdené. */
export default function Notice({ children, tone = 'paper' }: Props) {
  return <p className={`notice notice--${tone}`} role="note"><span className="notice-dot" aria-hidden="true" />{children}</p>;
}
