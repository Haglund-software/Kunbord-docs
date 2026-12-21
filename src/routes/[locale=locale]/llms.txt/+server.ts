import { locales } from '#lib/i18n.ts';
import { llmsIndex, originOf, textHeaders } from '#lib/server/llms.ts';
import type { EntryGenerator, RequestHandler } from './$types';

// The list of a language's pages for AI tools. `/llms.txt` is the same for the default language.
export const prerender = true;

export const entries: EntryGenerator = () => locales.map((locale) => ({ locale }));

export const GET: RequestHandler = ({ params, url }) =>
	new Response(llmsIndex(params.locale, originOf(url)), { headers: textHeaders });
