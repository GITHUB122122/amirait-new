import { notFound } from 'next/navigation';
import { requireAccess } from '../../../../../lib/admin/access';
import { getForm } from '../../../../../lib/admin/modules';
import { readSection } from '../../../../../lib/settings';
import SectionEditor from '../../../_ui/SectionEditor';

export async function generateMetadata({ params }) {
  return { title: getForm((await params).section)?.label };
}

export default async function SitePage({ params }) {
  await requireAccess();
  const section = getForm((await params).section);
  if (!section) notFound();
  return <SectionEditor sectionKey={section.key} initial={await readSection(section.key)} />;
}
