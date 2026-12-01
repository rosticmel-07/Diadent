import { notFound } from 'next/navigation';
import { SERVICES } from '../../data';
import ServiceView from './ServiceView';

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  return { title: s ? `${s.title} у Вінниці — Діадент` : 'Діадент' };
}

export default async function Page({ params }) {
  const { slug } = await params;
  if (!SERVICES.some((s) => s.slug === slug)) notFound();
  return <ServiceView slug={slug} />;
}
