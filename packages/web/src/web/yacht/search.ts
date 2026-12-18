import { copy } from './copy';
import { phaseSummaries } from './cycle-preview';
import { asset, images, langs, page, routes, services, type YachtRoute } from './data';
import { division } from './divisions';
import { serviceCopy } from './service-copy';
import { instagram, linkedin } from './social';
import { newStyleCopy } from './story-copy';
import type { Lang } from '../queries/wordpress';

export const siteOrigin = 'https://www.yachtdesignsrl.it';
const absolute = (path: string) => new URL(path, siteOrigin).href;
export const isDocument = (entry: YachtRoute) => !entry.path.includes('#');
export const isSearchPage = (entry: YachtRoute) => isDocument(entry) && !['account', 'map', 'privacy', 'cookies'].includes(entry.key) && !entry.key.startsWith('legal-');

export const business = {
  name: 'Yacht Design S.r.l.',
  telephone: '+39 011 19887170',
  email: 'info@yachtdesignsrl.it',
  street: 'Strada Fornacino 121/B',
  postalCode: '10040',
  city: 'Leinì',
};

export const companySummary: Record<Lang, string> = {
  it: 'Yacht Design S.r.l. produce modelli, stampi in vetroresina, componenti in composito e sedili nautici su misura per i cantieri, a Leinì (Torino).',
  en: 'Yacht Design S.r.l. makes master models, fibreglass moulds, composite parts and bespoke marine seats for shipyards in its workshop in Leinì, near Turin, Italy.',
  fr: 'À Leinì, près de Turin, Yacht Design S.r.l. fabrique des modèles, des moules en fibre de verre, des pièces composites et des sièges sur mesure pour les chantiers navals.',
  es: 'Yacht Design S.r.l. fabrica modelos, moldes de fibra de vidrio, piezas de material compuesto y asientos náuticos a medida en Leinì, cerca de Turín.',
};

// Titles and summaries for key landing pages; detailed pages use their existing localized editorial copy.
const searchCopy: Record<Lang, Record<string, string>> = {
  it: { home:'Stampi, compositi e selleria nautica', services:'Servizi di progettazione e produzione nautica', company:'Azienda di produzione nautica a Leinì, Torino', seats:'Selleria nautica e sedili su misura', models:'Modelleria, fresatura CNC e stampi nautici', contact:'Contatti e sede a Leinì, Torino', cycle:'Ciclo produttivo nautico in otto fasi', new:'New Style: componenti nautici su misura', content:'Tutte le lavorazioni', phase:'Fase', contactText:'Contatta Yacht Design a Leinì (Torino) per discutere il tuo progetto nautico: info@yachtdesignsrl.it · +39 011 19887170.' },
  en: { home:'Marine moulds, composites and upholstery', services:'Marine design and manufacturing services', company:'Marine manufacturing company in Leinì, Italy', seats:'Marine upholstery and bespoke boat seats', models:'Marine model making, CNC milling and moulds', contact:'Contact our workshop in Leinì, Italy', cycle:'The eight stages of marine manufacturing', new:'New Style: bespoke marine components', content:'All services', phase:'Stage', contactText:'Contact Yacht Design in Leinì, near Turin, Italy, to discuss your marine project: info@yachtdesignsrl.it · +39 011 19887170.' },
  fr: { home:'Moules, composites et sellerie nautique', services:'Services de conception et fabrication nautiques', company:'Fabricant nautique à Leinì, près de Turin', seats:'Sellerie nautique et sièges sur mesure', models:'Modelage, fraisage CNC et moules nautiques', contact:'Contact et atelier à Leinì, près de Turin', cycle:'Les huit étapes de la fabrication nautique', new:'New Style : pièces nautiques sur mesure', content:'Toutes les prestations', phase:'Étape', contactText:'Contactez Yacht Design à Leinì, près de Turin, pour discuter de votre projet nautique : info@yachtdesignsrl.it · +39 011 19887170.' },
  es: { home:'Moldes, composites y tapicería náutica', services:'Servicios de diseño y fabricación náutica', company:'Fabricación náutica en Leinì, cerca de Turín', seats:'Tapicería náutica y asientos a medida', models:'Modelería, fresado CNC y moldes náuticos', contact:'Contacto y taller en Leinì, cerca de Turín', cycle:'Las ocho fases de la fabricación náutica', new:'New Style: componentes náuticos a medida', content:'Todos los servicios', phase:'Fase', contactText:'Contacta con Yacht Design en Leinì, cerca de Turín, para hablar de tu proyecto náutico: info@yachtdesignsrl.it · +39 011 19887170.' },
};
export const servicesDirectoryHeading = (lang: Lang) => searchCopy[lang].content;
export const languageOfPath = (path: string): Lang => langs.find(lang => path.split('/')[1] === lang) ?? 'it';
export const localizedRoutes = (entry: YachtRoute) => langs.flatMap(lang => {
  const match = page(entry.key, lang);
  return match && isDocument(match) ? [match] : [];
});

type HeadNode = ['meta' | 'link' | 'script', Record<string, string>, string?];
export function searchHead(entry: YachtRoute | undefined, lang: Lang) {
  const key = entry?.key ?? '';
  const t = searchCopy[lang];
  const phase = /^phase([1-8])$/.exec(key);
  const title = `${phase ? `${t.phase} ${phase[1]}: ${entry!.label}` : t[key] ?? entry?.label ?? copy(lang, 'missing')} | Yacht Design`;
  const summaries: Record<string, string> = {
    home: companySummary[lang], company: `${companySummary[lang]} ${copy(lang, 'companyText')}`,
    services: serviceCopy[lang].lead, seats: division('seatIntro', lang), models: division('modelIntro', lang),
    contact: t.contactText, cycle: `${copy(lang, 'cycleHead')} ${copy(lang, 'companyText')}`,
    new: newStyleCopy[lang].intro, profile: copy(lang, 'profileIntro'), press: copy(lang, 'linkedinSource'),
  };
  const description = phase ? phaseSummaries[lang][Number(phase[1]) - 1] : summaries[key] ?? serviceCopy[lang].descriptions[services.indexOf(key)];
  const nodes: HeadNode[] = [];
  const meta = (name: string, content: string) => nodes.push(['meta', { name, content }]);
  const og = (name: string, content: string) => nodes.push(['meta', { property: `og:${name}`, content }]);
  if (!entry || !isSearchPage(entry)) return { title, nodes };
  const canonical = absolute(entry.path);
  const alternates = localizedRoutes(entry);
  nodes.push(['link', {rel:'canonical', href:canonical}]);
  for (const route of alternates) nodes.push(['link', {rel:'alternate', hreflang:route.lang, href:absolute(route.path)}]);
  const defaultRoute = alternates.find(route => route.lang === 'it');
  if (defaultRoute) nodes.push(['link', {rel:'alternate', hreflang:'x-default', href:absolute(defaultRoute.path)}]);
  if (description) meta('description', description);
  const socialImage = absolute(asset(images[key] ?? 'hero'));
  og('type', 'website'); og('site_name', business.name); og('title', title); og('url', canonical); og('image', socialImage);
  const locales: Record<Lang,string> = { it:'it_IT', en:'en_GB', fr:'fr_FR', es:'es_ES' };
  og('locale', locales[lang]);
  for (const route of alternates) if (route.lang !== lang) og('locale:alternate', locales[route.lang]);
  meta('twitter:card', 'summary_large_image');
  meta('twitter:title', title); meta('twitter:image', socialImage);
  if (description) { og('description', description); meta('twitter:description', description); }

  const orgId = `${siteOrigin}/#organization`;
  const graph: object[] = [];
  if (['home','company','contact'].includes(key)) graph.push({
    '@type':'Organization', '@id':orgId, name:business.name, url:`${siteOrigin}/`,
    logo:absolute('/images/yacht/header-logo.png'), description:companySummary[lang], sameAs:[instagram,linkedin],
    telephone:business.telephone, email:business.email,
    address:{'@type':'PostalAddress', streetAddress:business.street, postalCode:business.postalCode, addressLocality:business.city, addressRegion:'Piemonte', addressCountry:'IT'},
  });
  if (key === 'home') graph.push({'@type':'WebSite', '@id':`${siteOrigin}/#website`, name:'Yacht Design', url:`${siteOrigin}/`, inLanguage:langs, publisher:{'@id':orgId}});
  if (key !== 'home') {
    const parent = services.includes(key) ? page('services',lang) : phase ? page('cycle',lang) : undefined;
    const trail = [page('home',lang)!, ...(parent ? [parent] : []), entry];
    graph.push({'@type':'BreadcrumbList', itemListElement:trail.map((route,i) => ({'@type':'ListItem', position:i+1, name:route.label, item:absolute(route.path)}))});
  }
  graph.push({'@type': key === 'contact' ? 'ContactPage' : key === 'company' ? 'AboutPage' : 'WebPage', '@id':`${canonical}#webpage`, url:canonical, name:title, description, inLanguage:lang, isPartOf:{'@id':`${siteOrigin}/#website`}});
  nodes.push(['script', {type:'application/ld+json'}, JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')]);
  return { title, nodes };
}

export const indexablePaths = routes.filter(isSearchPage);
