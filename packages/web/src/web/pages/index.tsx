import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, Download, FileText, Globe2 } from 'lucide-react';
import { useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Link, useLocation, useParams } from 'wouter';
import { audit } from '../content/audit';
import '../audit.css';

const brief = ['', 'Contenuti e percorsi', 'Grafica e accessibilità', 'SEO e lingue', 'Prestazioni', 'Contatti e assistente', 'Priorità operative', 'Metodo e fonti'];
const signals = [
  { number: '52', text: 'Pagine pubbliche analizzate' },
  { number: '04', text: 'Lingue: IT / EN / FR / ES' },
  { number: '48', text: 'Pagine senza meta description' },
];
const no = (i: number) => String(i).padStart(2, '0');
const download = '/audit-yacht-design.md';
const pathFor = (id: string) => `/audit/${id}`;

export default function Index() {
  const { section } = useParams<{section: string}>();
  const [location] = useLocation();
  const selected = section ? audit.findIndex(x => x.id === section) : 0;
  const current = audit[selected];
  const next = audit[selected + 1];
  useEffect(() => {
    document.title = `${current?.title ?? 'Pagina non trovata'} — Yacht Design Audit`;
    if (!window.location.hash) window.scrollTo({top: 0, behavior: 'instant'});
  }, [location, current]);
  const toc = (onClick?: () => void) => <>{audit.map((area, i) => <Link key={area.id} href={pathFor(area.id)} aria-current={selected === i ? 'page' : undefined} className="audit-toc-link" onClick={onClick}><span className="audit-toc-num">{no(i)}</span><span>{brief[i] || area.title}</span>{selected === i ? <ArrowRight size={15} aria-hidden/> : null}</Link>)}</>;
  return <div className="audit-site">
    <a className="audit-skip" href="#contenuto">Salta al contenuto</a>
    <header className="audit-header"><div className="audit-wrap audit-header-inner">
      <Link href="/audit/sintesi" className="audit-brand"><img src="/images/logo.webp" alt="Yacht Design" width={64} height={46}/><span/><strong>Audit digitale</strong></Link>
      <div className="audit-top-actions"><Link href="/audit/fonti" className="audit-top-sources"><Globe2 size={15} aria-hidden/> Metodo e fonti</Link><a href={download} download className="audit-btn audit-btn-dark"><Download size={15} aria-hidden/> <span>Scarica il report</span></a></div>
    </div></header>
    {selected === 0 && <>
      <section className="audit-hero audit-wrap" aria-labelledby="hero-title">
        <img src="/images/hero.webp" alt="" width={1280} height={612} fetchPriority="high"/>
        <div className="audit-hero-copy">
          <div className="audit-kicker"><i/> Audit WordPress <span> / </span> 09.12.2026</div>
          <h1 id="hero-title">Yacht Design.<br/><em>L’audit del sito.</em></h1>
          <p>Cosa funziona, dove si perde chiarezza e cosa verificare prima di pubblicare il restyling.</p>
          <div className="audit-hero-actions">
            <a href="/" className="audit-btn audit-btn-light">Apri il restyling headless <ArrowUpRight size={17} aria-hidden/></a>
            <a href="#contenuto" className="audit-btn audit-btn-ghost">Leggi l’audit <ArrowDownRight size={17} aria-hidden/></a>
          </div>
        </div>
        <span className="audit-caption"><i/> Cantiere Yacht Design · Leinì, TO</span>
      </section>
      <div className="audit-wrap audit-metrics" aria-label="Audit in cifre">{signals.map(x => <div key={x.text}><strong>{x.number}</strong><span>{x.text}</span></div>)}</div>
    </>}
    <main id="contenuto" className="audit-wrap audit-layout" tabIndex={-1}>
      <aside className="audit-aside"><div className="audit-aside-inner"><p className="audit-kicker"><i/> Nel report</p><nav aria-label="Sezioni dell’audit">{toc()}</nav></div></aside>
      <details className="audit-mobile-nav"><summary>Sezioni dell’audit <ChevronDown size={17} aria-hidden/></summary><nav aria-label="Sezioni dell’audit">{toc(() => {const nav = document.querySelector<HTMLDetailsElement>('.audit-mobile-nav'); if (nav) nav.open = false;})}</nav></details>
      {current ? <article className="audit-article" key={current.id}>
        <div className="audit-kicker"><i/> {selected === 0 ? 'Panoramica' : `Sezione ${no(selected)} / 07`}</div>
        {selected === 0 ? <h2>{current.title}</h2> : <h1>{current.title}</h1>}
        <div className="audit-prose"><ReactMarkdown remarkPlugins={[remarkGfm]} components={{
          table: ({children}) => <div className="audit-table" tabIndex={0} role="region" aria-label="Tabella dei risultati"><table>{children}</table></div>,
          a: ({href,children}) => href?.startsWith('https://') ? <a href={href} target="_blank" rel="noreferrer">{children} <ArrowUpRight size={13} aria-hidden/></a> : <a href={href}>{children}</a>,
        }}>{current.markdown}</ReactMarkdown></div>
        {selected === 0 && <div className="audit-callout"><FileText size={19} aria-hidden/><div><strong>Da dove partire</strong><p>Metti subito in chiaro servizi e contatti; conserva URL, form e area riservata; collauda l’assistente nelle quattro lingue prima del lancio.</p><Link href="/audit/priorita">Vedi le priorità <ArrowRight aria-hidden size={15}/></Link></div></div>}
        <div className="audit-steps">{selected > 0 && <Link href={pathFor(audit[selected-1].id)}><ArrowLeft size={17} aria-hidden/> Precedente</Link>}{next && <Link className="audit-next" href={pathFor(next.id)}>{brief[selected+1]} <ArrowRight size={17} aria-hidden/></Link>}</div>
      </article> : <article className="audit-article"><h1>Pagina non trovata</h1><Link href="/audit/sintesi">Torna al riepilogo</Link></article>}
    </main>
    <footer className="audit-footer"><div className="audit-wrap"><span>YACHT DESIGN <small> / </small> AUDIT DIGITALE</span><a href="https://www.yachtdesignsrl.it/" target="_blank" rel="noreferrer">Sito originale <ArrowUpRight size={15} aria-hidden/></a></div></footer>
  </div>;
}
