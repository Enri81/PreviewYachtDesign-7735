import { ArrowUpRight } from 'lucide-react';
import type { Lang } from '../queries/wordpress';
import './contact-form-slot.css';

export const contactEmail = 'info@yachtdesignsrl.it';
const content = {
  it: { title:'Richiedi informazioni', interim:'Per informazioni sui nostri servizi o per parlarci del tuo progetto, scrivici direttamente.', email:'Scrivici via email' },
  en: { title:'Request information', interim:'For information about our services or to discuss your project, email us directly.', email:'Email us' },
  fr: { title:'Demander des informations', interim:'Pour en savoir plus sur nos services ou nous parler de votre projet, écrivez-nous directement.', email:'Écrivez-nous par e-mail' },
  es: { title:'Solicita información', interim:'Si quieres saber más sobre nuestros servicios o contarnos tu proyecto, escríbenos directamente.', email:'Escríbenos por correo' },
} satisfies Record<Lang,{title:string; interim:string; email:string}>;

export function ContactFormSlot({ lang }: { lang:Lang }) {
  const t = content[lang];
  return <section id="richiesta-informazioni" className="ych-contact-inquiry" aria-labelledby="ych-contact-inquiry-title">
    <h3 id="ych-contact-inquiry-title">{t.title}</h3>
    {/* Replace the fallback inside this slot with the WordPress-rendered shortcode during integration. */}
    <div className="ych-wsform-slot" data-integration="ws-form">
      <p>{t.interim}</p>
      <a className="ych-action ych-gold" href={`mailto:${contactEmail}`}>{t.email}<ArrowUpRight size={17} aria-hidden="true"/></a>
    </div>
  </section>;
}
