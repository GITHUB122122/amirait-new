import { adminRoute, readJson, refreshSite } from '../../../../../lib/admin/api';
import { AdminError } from '../../../../../lib/admin/errors';
import { getForm } from '../../../../../lib/admin/modules';
import { validateSection } from '../../../../../lib/admin/validate';
import { readSection } from '../../../../../lib/settings';

/* Saves one of the single forms, such as Client logos or Business settings. */
export const PUT = adminRoute(async ({ request, params, store }) => {
  const section = getForm(params.section);
  if (!section) throw new AdminError(404, 'Not found.');
  const { value: current } = await readSection(section.key);
  const { data, errors } = validateSection(section, await readJson(request), current);
  if (errors) throw new AdminError(422, 'Some fields need attention.', errors);
  const saved = await store.saveSection(section, data);
  refreshSite(section);
  return saved;
});
