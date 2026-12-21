import { defaultLocale } from '#lib/i18n.ts';
import { llmsFull, originOf, textHeaders } from '#lib/server/llms.ts';
import type { RequestHandler } from './$types';

// Every page in the default language, in sidebar order, in one file.
export const prerender = true;

export const GET: RequestHandler = ({ url }) =>
	new Response(llmsFull(defaultLocale, originOf(url)), { headers: textHeaders });
