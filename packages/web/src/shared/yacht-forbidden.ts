export const forbiddenCopy = {
  it: { title: 'Accesso negato', text: 'Non hai l’autorizzazione per visualizzare questa pagina. Se pensi che si tratti di un errore, contattaci.', home: 'Torna alla home' },
  en: { title: 'Access denied', text: 'You don’t have permission to view this page. If you think this is a mistake, please contact us.', home: 'Back to homepage' },
  fr: { title: 'Accès refusé', text: 'Vous n’avez pas l’autorisation de consulter cette page. Si vous pensez qu’il s’agit d’une erreur, contactez-nous.', home: 'Retour à l’accueil' },
  es: { title: 'Acceso denegado', text: 'No tienes permiso para ver esta página. Si crees que se trata de un error, ponte en contacto con nosotros.', home: 'Volver al inicio' },
} as const;

type Language = keyof typeof forbiddenCopy;
export const forbiddenPath = (lang: Language) => `${lang === 'it' ? '' : `/${lang}`}/403/`;
export function forbiddenLanguage(path: string): Language | undefined {
  const match = /^\/(?:(en|fr|es)\/)?403(?:\/|\.html)?$/.exec(path);
  return match ? (match[1] as Language | undefined) ?? 'it' : undefined;
}
