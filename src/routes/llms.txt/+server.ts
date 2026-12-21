import { defaultLocale } from '#lib/i18n.ts';
import { llmsIndex, originOf, textHeaders } from '#lib/server/llms.ts';
import type { RequestHandler } from './$types';

// The list of pages for AI tools, at the address they look for it. See https://llmstxt.org.
export const prerender = true;

export const GET: RequestHandler = ({ url }) =>
	new Response(llmsIndex(defaultLocale, originOf(url)), { headers: textHeaders });
