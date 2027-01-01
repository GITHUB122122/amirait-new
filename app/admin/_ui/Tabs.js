import { menuFor } from '../../../lib/admin/modules';

export const headingFor = (mod) => menuFor(mod.key)?.label ?? mod.label;

/* Switches between two kinds of the same thing, such as campaign artwork and websites. */
export default function Tabs({ current }) {
  const entry = menuFor(current);
  if (!entry || entry.tabs.length < 2) return null;
  return (
    <nav className="adm-tabs" aria-label={entry.label}>
      {entry.tabs.map((t) => <a key={t.key} href={t.href} aria-current={t.key === current ? 'page' : undefined}>{t.tab}</a>)}
    </nav>
  );
}
