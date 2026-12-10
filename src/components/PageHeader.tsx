import type { ReactNode } from 'react';
import Label from './Label';

type Props = { num?: string; label: string; title: string; lead: string; children?: ReactNode };

/** Tmavá hlavička podstránky s vrstevnicami. */
export default function PageHeader({ num, label, title, lead, children }: Props) {
  return <header className="page-header topo">
    <div className="wrap page-header-inner">
      <Label num={num} tone="night">{label}</Label>
      <h1 className="page-title">{title}</h1>
      <p className="page-lead">{lead}</p>
      {children}
    </div>
  </header>;
}
