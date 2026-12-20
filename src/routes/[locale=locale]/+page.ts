import { redirect } from '@sveltejs/kit';
import type { PageLoad } from './$types';

// The home page is in English only, at `/`. A language on its own goes to its docs.
export const load: PageLoad = ({ params }) => redirect(307, `/${params.locale}/docs`);
