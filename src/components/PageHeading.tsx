import type { ReactNode } from 'react';

type Props = { eyebrow: string; title: string; description: string; icon?: ReactNode };

export default function PageHeading({ eyebrow, title, description, icon }: Props) {
  return <section className="page-heading">
    {icon && <span className="page-icon">{icon}</span>}
    <span className="eyebrow">{eyebrow}</span>
    <h1>{title}</h1>
    <p>{description}</p>
    <div className="heading-orbit" aria-hidden="true"/>
  </section>;
}
