import { error } from "@sveltejs/kit";
import iconsMeta from "@merlin-chatou/sutairu/icons-meta";

/**
 * Load function of the icon pages: the icon named in the URL, null for the list
 * @param {{ params: { name?: string } }} event
 */
export function loadIcon({ params }) {
  if (!params.name) return { icon: null };
  const icon = iconsMeta.icons.find(({ name }) => name === params.name);
  if (!icon) error(404, `There is no icon named ${params.name}`);
  return { icon };
}
