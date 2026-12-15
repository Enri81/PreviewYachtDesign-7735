import { orpc } from '../lib/api';
export type Lang = 'it' | 'en' | 'fr' | 'es';
export const wpPage = (key: string, lang: Lang, enabled: boolean) => ({...orpc.wordpress.page.queryOptions({input:{key,lang}}),enabled,retry:false,staleTime:90000});
