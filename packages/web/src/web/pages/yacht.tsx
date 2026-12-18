import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from 'react';
import { Link, useLocation } from 'wouter';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, ChevronDown, Instagram, Linkedin, Menu, Pause, Play, Sun, UserRound, X } from 'lucide-react';
import { forbiddenCopy, forbiddenLanguage, forbiddenPath } from '../../shared/yacht-forbidden';
import type { Lang } from '../queries/wordpress';
import { companySummary, languageOfPath, servicesDirectoryHeading } from '../yacht/search';
import { useSearchHead } from '../yacht/use-search-head';
import { serviceCopy } from '../yacht/service-copy';
import { companyCopy, newStyleCopy } from '../yacht/story-copy';
import { copy, languageNames } from '../yacht/copy';
import { asset, images, langs, modelStages, normalize, page, phases, routes, services, url, type YachtRoute } from '../yacht/data';
import { instagram, linkedin } from '../yacht/social';
import { LinkedInFeed } from '../yacht/linkedin-feed';
import cyclePhotos from '../../shared/yacht-cycle-photos.json';
import sitePhotos from '../../shared/yacht-site-photos.json';
import { EditorialContent } from '../yacht/editorial-content';
import { phaseSummaries } from '../yacht/cycle-preview';
import { useYachtMotion } from '../yacht/use-yacht-motion';
import { customOptions, division, localized, modelNotes, seats } from '../yacht/divisions';
import { SiteAssistant } from '../yacht/site-assistant';
import { ContactFormSlot, contactEmail } from '../yacht/contact-form-slot';
import '../yacht/yacht.css';
import '../yacht/divisions.css';
import '../yacht/story.css';

type Mode='auto'|'light'|'dark';
const n=(x:number)=>String(x).padStart(2,'0');
const copyright=()=>`© ${new Date().getFullYear()} Yacht Design S.r.l. · P. IVA 03416590614`;
const label=(key:string,lang:Lang)=>key==='home'?copy(lang,'home'):page(key,lang)?.label??key;
const requestId=(lang:Lang)=>url('request',lang).split('#')[1];
function Action({href,children,kind='',external=false}:{href:string,children:ReactNode,kind?:string,external?:boolean}){
 const cls=`ych-action ${kind}`;
 return (external||href.startsWith('#')||href.startsWith('mailto:')||href.startsWith('tel:'))?<a className={cls} href={href} rel={external?'noopener noreferrer':undefined} target={external?'_blank':undefined}>{children}<ArrowUpRight size={17}/></a>:<Link className={cls} href={href}>{children}<ArrowUpRight size={17}/></Link>;
}
type ResponsivePhoto = { src:string; srcSet:string; width:number; height:number };
const photoAssets:Readonly<Record<string,ResponsivePhoto>>=sitePhotos;
const splitPhotoSizes='(max-width: 760px) calc(100vw - 40px), (max-width: 1725px) 48vw, 830px';
const tilePhotoSizes='(max-width: 720px) calc((100vw - 54px) / 2), (max-width: 1725px) calc((89vw - 28px) / 3), 503px';
const seatPhotoSizes='(max-width: 370px) calc(100vw - 30px), (max-width: 720px) calc((100vw - 56px) / 2), (max-width: 900px) 44vw, (max-width: 1725px) 21vw, 360px';
function Photo({name,alt='',eager=false,sizes=splitPhotoSizes,mobile,className,unmarked=false}:{name:string,alt?:string,eager?:boolean,sizes?:string,mobile?:string,className?:string,unmarked?:boolean}){
 const select=photoAssets[name], crop=mobile?photoAssets[mobile]:undefined;
 const img=<img {...select} className={className} src={select?.src??asset(name)} sizes={select?sizes:undefined} alt={alt} loading={eager?'eager':'lazy'} fetchPriority={eager?'high':'auto'} decoding="async"/>;
 const media=crop?<picture><source media="(max-width: 600px)" srcSet={crop.srcSet} sizes="100vw" width={crop.width} height={crop.height}/>{img}</picture>:img;
 return unmarked?media:<span className="ych-photo-mark">{media}</span>;
}
function Kicker({children}:{children:ReactNode}){return <div className="ych-kicker"><i/>{children}</div>;}
function Dialog({children,title,button,style='',dialogLabel}:{children:ReactNode,title:string,button:ReactNode,style?:string,dialogLabel?:string}){
 const ref=useRef<HTMLDialogElement>(null);
 return <><button className={style} type="button" onClick={()=>ref.current?.showModal()}>{button}</button><dialog className="ych-dialog" ref={ref} aria-label={dialogLabel??title} onClick={e=>{if(e.target===e.currentTarget)ref.current?.close()}}><button className="ych-close" aria-label={title} onClick={()=>ref.current?.close()}><X size={23}/></button>{children}</dialog></>;
}
function SocialLinks({lang}:{lang:Lang}){
 return <div className="ych-social" role="group" aria-label={copy(lang,'social')}>
  <a href={instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram"><Instagram size={17} aria-hidden="true"/></a>
  <a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn"><Linkedin size={17} aria-hidden="true"/></a>
 </div>;
}
function Header({lang,current,mode,setMode,forbidden=false}:{lang:Lang,current?:YachtRoute,mode:Mode,setMode:(m:Mode)=>void,forbidden?:boolean}){
 const drawer=useRef<HTMLDialogElement>(null);
 const [drawerOpen,setDrawerOpen]=useState(false);
 const [location]=useLocation();
 const closeDrawer=()=>drawer.current?.close();
 useEffect(()=>{drawer.current?.close()},[location]);
 const l=(key:string)=>label(key,lang);
 const nav=['home','company','seats','models','services','cycle','new','press'];
 const navLink=(key:string,inDrawer=false)=><Link key={key} href={url(key,lang)} onClick={inDrawer?closeDrawer:undefined} aria-current={current?.key===key?'page':undefined}>{key==='map'?copy(lang,'map'):l(key)}{inDrawer&&<ArrowUpRight size={17} aria-hidden="true"/>}</Link>;
 return <><div className="ych-top"><span><i/>{copy(lang,'preview')}</span><span>{copy(lang,'loc')}</span></div>
 <header className="ych-header"><div className="ych-head-inner">
  <Link className="ych-logo" href={url('home',lang)} aria-label={`Yacht Design — ${copy(lang,'home')}`}><img src="/images/yacht/header-logo.png" width={480} height={360} alt="Yacht Design" decoding="async"/></Link>
  <nav className="ych-nav" aria-label={copy(lang,'mainNav')}>{nav.map(key=>navLink(key))}<span className="ych-compact-contact">{navLink('contact')}</span></nav>
  <div className="ych-tools"><SocialLinks lang={lang}/>
   <details className="ych-drop" key={`lang-${location}`}><summary aria-label={`${copy(lang,'language')}: ${languageNames[lang]}`}><span>{lang.toUpperCase()}</span><ChevronDown size={12}/></summary><div>{langs.map(l=><Link key={l} href={forbidden?forbiddenPath(l):(page(current?.key??'home',l)?.path??url('privacy',l))} lang={l} aria-current={l===lang?'true':undefined}>{languageNames[l]}</Link>)}</div></details>
   <label className="ych-mode" title={copy(lang,'mode')}><Sun size={17}/><select aria-label={copy(lang,'mode')} value={mode} onChange={e=>setMode(e.target.value as Mode)}><option value="auto">{copy(lang,'auto')}</option><option value="light">{copy(lang,'light')}</option><option value="dark">{copy(lang,'dark')}</option></select></label>
   <Link className="ych-account" href={url('account',lang)} aria-label={l('account')} title={l('account')}><UserRound size={17}/></Link>
   <Action href={url('contact',lang)} kind="ych-head-cta">{l('contact')}</Action>
   <button className="ych-drawer-trigger" type="button" aria-label={copy(lang,'openNav')} aria-haspopup="dialog" aria-controls="ych-menu-panel" aria-expanded={drawerOpen} onClick={()=>{drawer.current?.showModal();setDrawerOpen(true)}}><Menu size={22} aria-hidden="true"/></button>
  </div>
 </div>
 <dialog id="ych-menu-panel" className="ych-drawer" ref={drawer} aria-label={copy(lang,'drawerNav')} onClose={()=>setDrawerOpen(false)} onClick={event=>{if(event.target===event.currentTarget)closeDrawer()}}>
  <div className="ych-drawer-inner"><div className="ych-drawer-top"><Kicker>Yacht Design</Kicker><button type="button" className="ych-drawer-close" aria-label={copy(lang,'close')} onClick={closeDrawer}><X size={24} aria-hidden="true"/></button></div>
   <nav aria-label={copy(lang,'drawerNav')} className="ych-drawer-links">{[...nav,'contact','account','map'].map(key=>navLink(key,true))}</nav>
   <div className="ych-drawer-foot"><SocialLinks lang={lang}/><small>{copyright()}</small></div>
  </div>
 </dialog></header></>;
}
function Footer({lang}:{lang:Lang}){
 const certificateRoot='/documents/yacht';
 return <footer className="ych-footer"><div className="ych-wrap">
  <div><Kicker>Yacht Design S.r.l.</Kicker><h2>{copy(lang,'contact')}</h2><Action href={url('contact',lang)} kind="ych-gold">{label('contact',lang)}</Action></div>
  <div className="ych-footer-grid">
   <div><p>Strada Fornacino 121/B<br/>10040 Leinì (TO) · Italia<br/><a href="tel:+3901119887170">+39 011 19887170</a><br/><a href="mailto:info@yachtdesignsrl.it">info@yachtdesignsrl.it</a></p><SocialLinks lang={lang}/></div>
   <nav aria-label="Yacht Design">{['company','profile','seats','models','services','cycle','press','account'].map(key=><Link key={key} href={url(key,lang)}>{label(key,lang)}</Link>)}</nav>
  </div>
  <div className="ych-certifications" role="group" aria-labelledby="ych-certifications-label">
   <p id="ych-certifications-label">{copy(lang,'certifications')}</p>
   <div className="ych-certification-links">
    <a href={`${certificateRoot}/certificato-italyx-rev3-manifattura-yacht-design-srl.pdf`} target="_blank" rel="noopener noreferrer">
     <img src="/images/yacht/italyx-logo.png" alt="ITALYX (PDF)" width={320} height={179} loading="lazy" decoding="async"/>
    </a>
    <a href={`${certificateRoot}/Certificate-IT343893-YACHT-DESIGN-SRL-9001.pdf`} target="_blank" rel="noopener noreferrer">
     <img src="/images/yacht/ISO-9001-certification-yacht-design.png" alt="ISO 9001:2015 (PDF)" width={240} height={66} loading="lazy" decoding="async"/>
    </a>
   </div>
  </div>
  <div className="ych-base"><span>{copyright()}</span><Link href={url('privacy',lang)}>{label('privacy',lang)}</Link><Link href={url('cookies',lang)}>{label('cookies',lang)}</Link><Link href={url('legal-imprint',lang)}>{label('legal-imprint',lang)}</Link><Link href={url('map',lang)}>{copy(lang,'map')}</Link></div>
  <p className="ych-footer-credit"><span lang="en">Powered by</span><a href="https://www.gusellamediaanddesign.com/" target="_blank" rel="noopener noreferrer"><img src="/images/yacht/gmd-footer-logo.png" alt="GM&amp;D" width={50} height={50} loading="lazy" decoding="async"/></a></p>
 </div></footer>;
}
function Cycle({lang,standalone=false}:{lang:Lang,standalone?:boolean}){
 const [selected,set]=useState(0);
 const [paused,setPaused]=useState(false);
 const [hovered,setHovered]=useState<number|null>(null);
 const preview=hovered??selected;
 const items=phases(lang);const active=items[preview];
 const thumbnail=cyclePhotos[preview].thumb;
 return <section className={standalone?'ych-cycle ych-cycle-page':'ych-cycle'} id="cycle" data-rotate={!standalone?true:undefined} data-paused={paused||undefined}>
  <div className="ych-wrap">
   <Kicker>04 / {label('cycle',lang)}</Kicker>
   {standalone?<h1>{copy(lang,'cycleHead')}</h1>:<h2>{copy(lang,'cycleHead')}</h2>}
   <p>{copy(lang,'cycleText')}</p>
   <div className="ych-cycle-grid" onPointerLeave={()=>setHovered(null)} onKeyDown={event=>{if(event.key==='Escape')setHovered(null)}}>
    <div className="ych-cycle-dial">
     <div className="ych-wheel">
      <div className="ych-circle" aria-hidden="true"/>
      <div className="ych-wheel-mark">YACHT<br/>DESIGN<span>08 / 08</span></div>
      {items.map((r,i)=><button key={r.key} type="button" style={{'--a':`${i*45-90}deg`,'--b':`${90-i*45}deg`} as CSSProperties}
       className={i===preview?'ych-node active':'ych-node'} aria-pressed={i===selected} aria-label={`${n(i+1)} ${r.label}`} aria-controls="ych-phase-detail"
       onPointerEnter={event=>{if(!standalone&&event.pointerType==='mouse')setHovered(i)}}
       onFocus={event=>{if(!standalone&&event.currentTarget.matches(':focus-visible')){setHovered(null);set(i)}}}
       onClick={()=>{setHovered(null);set(i)}}>{n(i+1)}</button>)}
     </div>
     {!standalone&&<button type="button" className="ych-cycle-motion" onClick={()=>setPaused(value=>!value)}>
      {paused?<Play size={14} aria-hidden="true"/>:<Pause size={14} aria-hidden="true"/>}{copy(lang,paused?'cycleResume':'cyclePause')}
     </button>}
    </div>
    <div id="ych-phase-detail" className="ych-cycle-detail ych-cycle-preview" aria-live={hovered===null?'polite':'off'}>
     <div className="ych-cycle-preview-heading">
      <span className="ych-photo-mark"><img {...thumbnail} sizes="(max-width: 683px) 82px, (max-width: 1317px) 12vw, 158px" width={160} height={160} alt="" loading="lazy" decoding="async"/></span>
      <div><span className="ych-counter">{n(preview+1)}<small> / 08</small></span><h3>{active.label}</h3></div>
     </div>
     {!standalone&&<p>{phaseSummaries[lang][preview]}</p>}
     <Link href={active.path}>{copy(lang,'read')} <ArrowRight size={18} aria-hidden="true"/></Link>
    </div>
   </div>
   <div className="ych-cycle-links">{items.map((r,i)=><Link key={r.key} href={r.path}><small>{n(i+1)}</small>{r.label}<ArrowUpRight size={14}/></Link>)}</div>
  </div>
 </section>;
}
function Editorial({lang,tag,title,text,image,href,action,reverse=false}:{lang:Lang,tag:string,title:string,text:string,image:string,href:string,action:string,reverse?:boolean}){
 return <section className={`ych-wrap ych-editorial ${reverse?'reverse':''}`} lang={lang}><div><Kicker>{tag}</Kicker><h2>{title}</h2>{text&&<p>{text}</p>}<Action href={href}>{action}</Action></div><Photo name={image}/></section>;
}
function Tiles({lang,keys}:{lang:Lang,keys:string[]}){return <div className="ych-tiles">{keys.map((key,i)=><Link key={key} href={url(key,lang)}><Photo name={photoAssets[`tile-${key}`]?`tile-${key}`:(images[key]??'factory')} sizes={tilePhotoSizes}/><div><span>{n(i+1)}</span><h3>{label(key,lang)}</h3><ArrowUpRight size={19}/></div></Link>)}</div>;}
function Services({lang}:{lang:Lang}){
 const [active,setActive]=useState(0);
 const words=serviceCopy[lang];
 const item=services[active]!;
 const count=services.length;
 const step=(direction:number)=>setActive(index=>(index+direction+count)%count);
 return <>
  <section className="ych-hero ych-short-hero ych-services-hero"><Photo name="hero" sizes="100vw" eager unmarked/><div className="ych-wrap ych-hero-copy">
   <Kicker>Yacht Design / Leinì</Kicker><h1>{label('services',lang)}</h1><p>{words.lead}</p>
  </div></section>
  <section className="ych-wrap ych-section ych-service-explorer" aria-labelledby="ych-service-heading">
   <div className="ych-service-head"><h2 id="ych-service-heading">{words.explorer}</h2>
    <div className="ych-service-controls"><button type="button" aria-label={words.previous} aria-controls="ych-service-panel" onClick={()=>step(-1)}><ArrowLeft size={20} aria-hidden="true"/></button><button type="button" aria-label={words.next} aria-controls="ych-service-panel" onClick={()=>step(1)}><ArrowRight size={20} aria-hidden="true"/></button></div>
   </div>
   <div className="ych-service-progress" aria-hidden="true">{services.map((key,index)=><span data-current={index===active} key={key}/>)}</div>
   <div id="ych-service-panel" className="ych-service-panel" aria-live="polite" aria-atomic="true">
    <div className="ych-service-visual" key={`image-${item}`}><Photo name={images[item]!} sizes="(max-width: 720px) calc(100vw - 40px), (max-width: 1725px) 56vw, 955px"/></div>
    <div className="ych-service-details" key={item}><Kicker>{n(active+1)} / {n(count)}</Kicker><h3>{label(item,lang)}</h3><p>{words.descriptions[active]}</p><Action href={url(item,lang)}>{copy(lang,'read')}</Action></div>
   </div>
   <nav className="ych-service-directory" aria-labelledby="ych-service-directory-heading"><h2 id="ych-service-directory-heading">{servicesDirectoryHeading(lang)}</h2><ul>{services.map(key=><li key={key}><Link href={url(key,lang)}>{label(key,lang)}<ArrowUpRight size={15} aria-hidden="true"/></Link></li>)}</ul></nav>
  </section>
  <Enquiry lang={lang}/>
 </>;
}
function Home({lang}:{lang:Lang}){
 return <><section className="ych-hero ych-home-hero"><Photo name="hero" mobile="hero-mobile" sizes="100vw" eager unmarked/><div className="ych-wrap ych-hero-copy"><Kicker>01 / {copy(lang,'loc')}</Kicker><h1>{copy(lang,'claimStart')}<br className="ych-desktop"/> <em>{copy(lang,'claimEnd')}</em></h1><p>{copy(lang,'hero')}</p><div className="ych-actions"><Action href={url('seats',lang)} kind="ych-gold">{copy(lang,'explore')}</Action><Action href={url('company',lang)} kind="ych-clear">{copy(lang,'about')}</Action></div></div><div className="ych-hero-index"><a href="#company" aria-label={copy(lang,'about')}><ArrowDown size={18}/></a><span>01 — 08</span></div></section>
 <div id="company"><Editorial lang={lang} tag={`02 / ${label('company',lang)}`} title={copy(lang,'companyHead')} text={companySummary[lang]} image="factory" href={url('company',lang)} action={copy(lang,'about')}/></div>
 <section className="ych-hero ych-seats-feature"><Photo name="seller-detail" mobile="seller-detail-mobile" sizes="100vw" unmarked/><div className="ych-wrap ych-hero-copy"><Kicker>03 / {copy(lang,'seatKicker')}</Kicker><Photo unmarked name="seller-logo" sizes="clamp(65px, 7vw, 106px)" className="ych-seat-logo" alt="Yacht Design Upholstery Division"/><h2>{copy(lang,'seatHead')}</h2><p>{copy(lang,'seatText')}</p><div className="ych-actions"><Action href={url('seats',lang)} kind="ych-gold">{copy(lang,'explore')}</Action><Action href={url('request',lang)} kind="ych-clear">{copy(lang,'ask')}</Action></div></div></section>
 <Cycle lang={lang}/><Editorial lang={lang} tag={`05 / ${copy(lang,'modelKicker')}`} title={copy(lang,'modelHead')} text={copy(lang,'modelText')} image="model-editorial" href={url('models',lang)} action={copy(lang,'modelCta')} reverse/>
 <section className="ych-wrap ych-section ych-home-services"><Kicker>06 / {label('services',lang)}</Kicker><h2>{label('services',lang)}</h2><Tiles lang={lang} keys={services}/><Action href={url('services',lang)}>{label('services',lang)}</Action></section><Editorial lang={lang} tag="07 / New Style" title={label('new',lang)} text="" image="new" href={url('new',lang)} action={copy(lang,'read')} reverse/><Press lang={lang} compact/></>;
}
function Enquiry({lang,variant}:{lang:Lang,variant?:'seats'|'models'|'contact'}){
 const heading=variant==='seats'?copy(lang,'ask'):variant==='models'?copy(lang,'techRequest'):copy(lang,'contact');
 if(variant==='contact') return <section className="ych-enquiry"><div className="ych-wrap ych-enquiry-columns">
  <div className="ych-contact-info"><Kicker>{label('contact',lang)}</Kicker><h2>{heading}</h2><p>{copy(lang,'contactNote')}</p>
   <address className="ych-address"><strong>Yacht Design S.r.l.</strong><span>Strada Fornacino 121/B<br/>10040 Leinì (TO), Italia</span><a href={`mailto:${contactEmail}`}>{contactEmail}</a><a href="tel:+3901119887170">+39 011 19887170</a></address>
  </div>
  <ContactFormSlot lang={lang}/>
 </div></section>;
 return <section className="ych-enquiry" id={variant==='seats'||variant==='models'?requestId(lang):undefined}><div className="ych-wrap ych-enquiry-columns"><div><Kicker>{variant==='seats'?label('seats',lang):variant==='models'?label('models',lang):label('contact',lang)}</Kicker><h2>{heading}</h2><p>{copy(lang,'contactNote')}</p><div className="ych-actions"><Action href={`mailto:${contactEmail}${variant==='seats'||variant==='models'?`?subject=${encodeURIComponent(heading)}`:''}`} kind="ych-gold">{copy(lang,'write')}</Action><Action href={url('contact',lang)} kind="ych-clear">{label('contact',lang)}</Action></div></div></div></section>;
}
function DivisionDetails({entry,title}:{entry:YachtRoute,title:string}){
 return <details className="ych-division-details"><summary>{title}</summary><EditorialContent entry={entry}/></details>;
}
function Seat({entry}:{entry:YachtRoute}){
 const {lang}=entry;
 const d=(key:Parameters<typeof division>[0])=>division(key,lang);
 return <div className="ych-seat ych-division ych-division-seat">
  <section className="ych-hero ych-seat-hero ych-division-hero"><Photo name="seller-cockpit" mobile="seller-cockpit-mobile" sizes="100vw" eager unmarked/><div className="ych-wrap ych-hero-copy"><Photo unmarked name="seller-logo" sizes="clamp(56px, 6vw, 88px)" className="ych-seat-logo" alt="Yacht Design Upholstery Division"/><Kicker>{copy(lang,'seatKicker')}</Kicker><h1>{entry.label}</h1><p>{d('seatIntro')}</p><div className="ych-actions"><Action href={url('request',lang)} kind="ych-gold">{copy(lang,'ask')}</Action><a className="ych-action ych-clear" href="#gallery">{d('exploreModels')}<ArrowDown size={17} aria-hidden="true"/></a></div></div></section>
  <section className="ych-wrap ych-division-block ych-division-editorial"><div><Kicker>01 / {d('anatomy')}</Kicker><h2>{d('seatHeadline')}</h2><p>{copy(lang,'customText')} {copy(lang,'processText')}</p></div><figure><Photo name="seller-work"/><figcaption>01 / Yacht Design · Upholstery Division</figcaption></figure></section>
  <section className="ych-division-surface"><div className="ych-wrap ych-division-block ych-division-custom"><figure><Photo name="seller-sketch"/><figcaption>02 / Yacht Design · Upholstery Division</figcaption></figure><div><Kicker>02 / {copy(lang,'custom')}</Kicker><h2>{d('madeToMeasure')}</h2><dl>{customOptions.map(([title,text],i)=><div key={title[0]}><dt><span aria-hidden="true">{n(i+1)}</span>{localized(title,lang)}</dt><dd>{localized(text,lang)}</dd></div>)}</dl></div></div></section>
  <section className="ych-wrap ych-division-block ych-division-collection" id="gallery"><Kicker>03 / {copy(lang,'collection')}</Kicker><h2>{d('seatCollection')}</h2><div className="ych-collection-grid">{seats.map(({image,name,description},i)=><article className={'ych-collection-item'+(i===0?' featured':'')} key={name}><div className="ych-collection-photo"><Photo name={image} sizes={i===0?splitPhotoSizes:seatPhotoSizes} alt={name}/></div><div className="ych-collection-caption"><span className="ych-division-number">{n(i+1)} / 05</span><h3>{name}</h3><p>{localized(description,lang)}</p><Dialog title={copy(lang,'close')} dialogLabel={name} style="ych-collection-expand" button={<>{d('viewPhoto')}<ArrowUpRight size={15} aria-hidden="true"/></>}><Photo name={image} sizes="(max-width: 680px) 90vw, 644px" alt={name}/></Dialog></div></article>)}</div><DivisionDetails key={lang} entry={entry} title={copy(lang,'more')}/></section>
  <Enquiry lang={lang} variant="seats"/>
 </div>;
}
function Model({entry}:{entry:YachtRoute}){
 const {lang}=entry;
 const d=(key:Parameters<typeof division>[0])=>division(key,lang);
 const area=new Intl.NumberFormat(lang,{useGrouping:'always'}).format(6000);
 return <div className="ych-division ych-division-model">
  <section className="ych-hero ych-model-hero ych-division-hero"><Photo name="model" sizes="100vw" eager unmarked/><div className="ych-wrap ych-hero-copy"><Kicker>{copy(lang,'modelKicker')}</Kicker><h1>{entry.label}</h1><p>{d('modelIntro')}</p><div className="ych-actions"><Action href={url('technical',lang)} kind="ych-gold">{copy(lang,'techRequest')}</Action><a className="ych-action ych-clear" href="#workflow">{d('seeProcess')}<ArrowDown size={17} aria-hidden="true"/></a></div></div></section>
  <section className="ych-division-surface ych-capacity"><div className="ych-wrap"><Kicker>{d('capacity')}</Kicker><dl><div><dt>{d('milling')}</dt><dd><small>{d('upTo')}</small> 30 m</dd></div><div><dt>{d('plant')}</dt><dd>{area} m²</dd></div><div><dt>{d('fullScale')}</dt><dd>1:1</dd></div></dl></div></section>
  <section className="ych-wrap ych-division-block ych-division-workflow" id="workflow"><div><Kicker>01 / CAD–CAM</Kicker><h2>{d('modelHeadline')}</h2><p>{d('journey')}</p><figure><Photo name="model-workflow"/><figcaption>01 / Yacht Design · Modelleria</figcaption></figure></div><ol>{modelStages[lang].map((stage,i)=><li key={stage}><span className="ych-division-number" aria-hidden="true">{n(i+1)}</span><div><h3>{stage}</h3><p>{localized(modelNotes[i],lang)}</p></div></li>)}</ol></section>
  <section className="ych-division-surface"><div className="ych-wrap ych-division-block ych-division-editorial ych-division-model-detail"><figure><Photo name="model-mould"/><figcaption>02 / Yacht Design · Modelleria</figcaption></figure><div><Kicker>02 / {label('molds',lang)}</Kicker><h2>{d('modelDetail')}</h2><p>{d('modelDetailText')}</p><Action href={url('molds',lang)}>{label('molds',lang)}</Action></div></div></section>
  <section className="ych-wrap ych-division-block ych-division-resources"><Kicker>03 / {copy(lang,'industry')}</Kicker><h2>{copy(lang,'technology')}</h2><Tiles lang={lang} keys={['design','molds','cycle']}/><DivisionDetails key={lang} entry={entry} title={d('modelMore')}/></section><Enquiry lang={lang} variant="models"/>
 </div>;
}
function Press({lang,compact=false}:{lang:Lang,compact?:boolean}){
 const title=label('press',lang);
 return <section className="ych-section ych-wrap ych-press">
  <Kicker>{compact?'08 / ':''}LinkedIn / Yacht Design</Kicker>
  {compact?<h2>{title}</h2>:<h1>{title}</h1>}
  <p>{copy(lang,'linkedinSource')}</p>
  <div className="ych-actions">
   {compact&&<Action href={url('press',lang)}>{title}</Action>}
   <Action href={linkedin} external>{copy(lang,'linkedinProfile')}</Action>
  </div>
  {!compact&&<><EditorialContent entry={page('press',lang)!} variant="notice"/><LinkedInFeed lang={lang}/></>}
 </section>;
}
function SiteMap({lang}:{lang:Lang}){
 const grouping=[['company','home','profile','new'],['services',...services,'seats','request','models','technical'],['cycle',...phases(lang).map(p=>p.key)],['contact','press','account','privacy','cookies']];
 const captions={request:copy(lang,'ask'),technical:copy(lang,'techRequest')};
 const documents=routes.filter(r=>r.lang===lang&&r.key.startsWith('legal-'));
 return <section className="ych-wrap ych-section"><Kicker>Yacht Design / {lang.toUpperCase()}</Kicker><h1>{copy(lang,'map')}</h1><div className="ych-map">{grouping.map(([group,...keys])=><section key={group}><h2><Link href={url(group,lang)}>{label(group,lang)}</Link></h2>{keys.map(key=><Link className="ych-map-link" key={key} href={url(key,lang)}>{captions[key as keyof typeof captions]??label(key,lang)}<ArrowUpRight size={15} aria-hidden="true"/></Link>)}</section>)}<section><h2>{copy(lang,'legalDocuments')}</h2>{documents.map(r=><Link key={r.key} className="ych-map-link" href={r.path}>{r.label}<ArrowUpRight size={15} aria-hidden="true"/></Link>)}</section></div></section>;
}
function CompanyProfile({lang}:{lang:Lang}){
 return <><section className="ych-wrap ych-section ych-profile"><article><Kicker>Yacht Design / Leinì</Kicker><h1>{label('profile',lang)}</h1><p>{copy(lang,'profileIntro')}</p><p>{copy(lang,'companyText')}</p><div className="ych-actions"><Action href="/documents/yacht/company-profile-it.pdf" external>PDF · Italiano</Action><Action href="/documents/yacht/company-profile-en.pdf" external>PDF · English</Action></div></article><Photo name="profile-workshop" eager unmarked/></section><section className="ych-wrap ych-section"><Kicker>{copy(lang,'expertise')}</Kicker><h2>{copy(lang,'companyHead')}</h2><Tiles lang={lang} keys={['services','cycle','models','seats']}/></section></>;
}

function StoryPhoto({name,caption,index,eager=false,unmarked=false}:{name:string,caption:string,index:string,eager?:boolean,unmarked?:boolean}){
 return <figure className="ych-story-photo"><Photo name={name} eager={eager} unmarked={unmarked}/><figcaption><span aria-hidden="true">{index}</span>{caption}</figcaption></figure>;
}
function Company({lang}:{lang:Lang}){
 const t=companyCopy[lang];
 return <>
  <section className="ych-wrap ych-section ych-company-intro">
   <div className="ych-story-copy"><Kicker>Yacht Design / {copy(lang,'loc')}</Kicker><h1>{label('company',lang)}</h1><p className="ych-story-lead">{copy(lang,'profileIntro')}</p><p>{copy(lang,'companyText')}</p><Action href={url('profile',lang)}>{label('profile',lang)}</Action></div>
   <StoryPhoto name="company-workshop" caption={t.photos[0]} index="01" eager unmarked/>
  </section>
  <section className="ych-company-clients"><div className="ych-wrap"><h2>{t.clients}</h2><ul><li>Azimut</li><li>Sanlorenzo</li><li>Cantiere del Pardo</li><li>Sacs</li><li>Bluegame</li></ul></div></section>
  <section className="ych-wrap ych-section ych-company-craft">
   <div className="ych-company-craft-head ych-story-copy"><div><Kicker>{copy(lang,'philosophy')}</Kicker><h2>{t.craft}</h2></div><p>{t.text}</p></div>
   <div className="ych-company-diptych"><StoryPhoto name="company-milling" caption={t.photos[1]} index="02"/><StoryPhoto name="company-finishing" caption={t.photos[2]} index="03"/></div>
   <div className="ych-actions"><Action href={url('cycle',lang)}>{label('cycle',lang)}</Action><Action href={url('services',lang)}>{label('services',lang)}</Action></div>
  </section>
 </>;
}
function NewStyle({lang}:{lang:Lang}){
 const t=newStyleCopy[lang];
 return <>
  <section className="ych-hero ych-short-hero ych-new-hero"><Photo name="new-hero" mobile="new-hero-mobile" sizes="100vw" eager unmarked/><div className="ych-wrap ych-hero-copy"><Kicker>Yacht Design / New Style</Kicker><h1>{t.title}</h1><p>{t.intro}</p><Action href={url('contact',lang)} kind="ych-gold">{t.cta}</Action></div></section>
  <section className="ych-wrap ych-section ych-new-offer">
   <StoryPhoto name="new-spread" caption={t.photo} index="01"/>
   <div className="ych-story-copy"><Kicker>{copy(lang,'custom')}</Kicker><h2>{t.offer}</h2><p>{t.text}</p><Action href={url('composites',lang)}>{label('composites',lang)}</Action></div>
  </section>
  <section className="ych-new-workflow"><div className="ych-wrap ych-section"><Kicker>{copy(lang,'workflow')}</Kicker><h2>{t.process}</h2><ol>{t.steps.map(([title,description],i)=><li key={title}><span aria-hidden="true">{n(i+1)}</span><h3>{title}</h3><p>{description}</p></li>)}</ol><Action href={url('contact',lang)}>{t.cta}</Action></div></section>
 </>;
}

function Simple({entry}:{entry:YachtRoute}){
 const {lang,key}=entry, phase=key.startsWith('phase');
 const index=phase?Number(key.slice(5)):0;
 const phaseHero=cyclePhotos[index-1]?.hero;
 const img=phaseHero?.src??images[key];
 const isLegal=key==='privacy'||key==='cookies'||key.startsWith('legal-');
 return <><section className={img?`ych-hero ych-short-hero${phase?' ych-phase-hero':''}`:`ych-section ych-wrap ych-page-intro${isLegal?' ych-legal-intro':''}`}>{phaseHero?<img src={phaseHero.src} srcSet={phaseHero.srcSet} sizes="(max-width: 512px) 512px, 100vw" alt="" fetchPriority="high" decoding="async"/>:img&&<Photo name={img} sizes="100vw" eager unmarked/>}<div className={img?'ych-wrap ych-hero-copy':undefined}><Kicker>{phase?`${copy(lang,'stage')} ${n(index)} / 08`:isLegal?copy(lang,'legalDocuments'):'Yacht Design / Leinì'}</Kicker><h1>{entry.label}</h1>{key==='account'&&<><p>{copy(lang,'private')}</p><div className="ych-actions"><Action href={url('contact',lang)}>{label('contact',lang)}</Action></div></>}</div></section>
 <EditorialContent entry={entry} variant={phase?'phase':isLegal?'legal':undefined}/>
 {phase&&<nav className="ych-wrap ych-section ych-phase-navigation" aria-label={label('cycle',lang)}><Action href={url('cycle',lang)}>{label('cycle',lang)}</Action>{index<8&&<Action href={url(`phase${index+1}`,lang)}>{label(`phase${index+1}`,lang)}</Action>}</nav>}
 {key==='composites'&&<section className="ych-wrap ych-section ych-related"><p>{copy(lang,'compositeText')}</p><Tiles lang={lang} keys={['carbon','infusion']}/><Action href={url('phase5',lang)}>{label('phase5',lang)}</Action></section>}
 {services.includes(key)&&key!=='composites'&&<section className="ych-wrap ych-section ych-related"><Action href={url('cycle',lang)}>{label('cycle',lang)}</Action><Tiles lang={lang} keys={services.filter(k=>k!==key)}/></section>}
 {(key==='contact'||services.includes(key))&&<Enquiry lang={lang} variant={key==='contact'?'contact':undefined}/>}</>;
}
function BackToTop({lang,site}:{lang:Lang,site:RefObject<HTMLDivElement|null>}){
 const [visible,setVisible]=useState(false);
 useEffect(()=>{
  const update=()=>setVisible(window.scrollY>Math.min(window.innerHeight*.65,550));
  update();
  window.addEventListener('scroll',update,{passive:true});
  window.addEventListener('resize',update);
  return ()=>{window.removeEventListener('scroll',update);window.removeEventListener('resize',update)};
 },[]);
 const toTop=()=>{
  site.current?.focus({preventScroll:true});
  window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 };
 return <button className="ych-back-top" type="button" data-visible={visible} tabIndex={visible?0:-1} aria-hidden={!visible} aria-label={copy(lang,'backToTop')} title={copy(lang,'backToTop')} onClick={toTop}><ArrowUp size={21} aria-hidden="true"/></button>;
}
function Forbidden({lang}:{lang:Lang}){
 const content=forbiddenCopy[lang];
 return <section className="ych-forbidden" aria-labelledby="ych-forbidden-title"><div className="ych-wrap">
  <Kicker>403 / Yacht Design</Kicker><h1 id="ych-forbidden-title">{content.title}</h1><p>{content.text}</p>
  <div className="ych-actions"><Action href={url('home',lang)} kind="ych-gold">{content.home}</Action><Action href={url('contact',lang)} kind="ych-clear">{label('contact',lang)}</Action></div>
 </div></section>;
}
export default function Yacht(){
 const [location,setLocation]=useLocation();const path=normalize(location);const exact=routes.find(r=>r.path===path);const aliasLang=path.split('/')[1] as Lang;
 const legacy=!exact?(routes.find(r=>r.original===path)??(langs.includes(aliasLang)&&path===`/${aliasLang}/`?page('home',aliasLang):undefined)):undefined;const entry=exact??legacy;
 const pressBase=!entry?routes.find(r=>r.key==='press'&&(path.startsWith(r.path)||path===`/${r.lang}/press-area/`)):undefined;
 const blockedLang=forbiddenLanguage(location);
 const lang=blockedLang??entry?.lang??pressBase?.lang??languageOfPath(path);const key=entry?.key;
 const site=useRef<HTMLDivElement>(null);
 const [mode,setMode]=useState<Mode>(()=>{try{return (['auto','light','dark'].find(x=>x===localStorage.getItem('yacht-theme'))??'auto') as Mode}catch{return 'auto'}});
 useEffect(()=>{
  const root=site.current,header=root?.querySelector('.ych-header');
  if(!root||!header)return;
  const measure=()=>root.style.setProperty('--ych-header-height',`${header.getBoundingClientRect().height}px`);
  measure();
  const observer=new ResizeObserver(measure);
  observer.observe(header);
  const banner=root.querySelector('.ych-top');
  const pin=new IntersectionObserver(([entry])=>{header.toggleAttribute('data-pinned',!entry.isIntersecting)});
  if(banner)pin.observe(banner);
  return ()=>{observer.disconnect();pin.disconnect()};
 },[]);
 useEffect(()=>{try{localStorage.setItem('yacht-theme',mode)}catch{/* browser storage unavailable */}},[mode]);
 useEffect(()=>{if(legacy||pressBase)setLocation((legacy??pressBase)!.path,{replace:true});if(!window.location.hash)window.scrollTo(0,0);else requestAnimationFrame(()=>document.getElementById(window.location.hash.slice(1))?.scrollIntoView());},[entry,lang,location,legacy,pressBase,setLocation]);
 useSearchHead(entry??pressBase,lang,blockedLang?`${forbiddenCopy[blockedLang].title} (403) | Yacht Design`:undefined);
 useYachtMotion(site,location);
 return <div className="ych-site" data-mode={mode} ref={site} tabIndex={-1}><a className="ych-skip" href="#main">{copy(lang,'skip')}</a><Header lang={lang} current={entry??pressBase} mode={mode} setMode={setMode} forbidden={!!blockedLang}/><main id="main" tabIndex={-1}>
 {blockedLang?<Forbidden lang={blockedLang}/>:key==='home'?<Home lang={lang}/>:key==='map'?<SiteMap lang={lang}/>:key==='company'?<Company lang={lang}/>:key==='new'?<NewStyle lang={lang}/>:key==='profile'?<CompanyProfile lang={lang}/>:key==='cycle'?<Cycle key={lang} lang={lang} standalone/>:key==='services'?<Services key={lang} lang={lang}/>:key==='seats'?<Seat entry={entry!}/>:key==='models'?<Model entry={entry!}/>:key==='press'||pressBase?<Press lang={lang}/>:entry?<Simple entry={entry}/>:<section className="ych-wrap ych-section"><Kicker>404 / Yacht Design</Kicker><h1>{copy(lang,'missing')}</h1><Action href={url('home',lang)}>{copy(lang,'home')}</Action></section>}
 </main><Footer lang={lang}/><div className="ych-floating-tools"><BackToTop lang={lang} site={site}/>{!blockedLang && <SiteAssistant key={lang} lang={lang} contact={url('contact',lang)}/>}</div></div>;
}
