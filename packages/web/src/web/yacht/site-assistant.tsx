import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, Send, X } from 'lucide-react';
import { Link } from 'wouter';
import type { Lang } from '../queries/wordpress';
import './site-assistant.css';

type Source = {path:string; title:string};
type Turn = {question:string; answer?:string; sources?:Source[]};
const assistantName = 'Nauta';
const labels = {
  it:{intro:'Sono Nauta, la guida virtuale di Yacht Design. Hai una domanda? Rispondo usando le informazioni pubblicate sul sito.', example:'Dove ha sede Yacht Design?', input:'Scrivi una domanda', send:'Invia', close:'Chiudi', sources:'Fonti', contact:'Contatti', privacy:'Non inserire dati personali o riservati.', waiting:'Cerco nel sito…', noAnswer:'Non ho trovato una risposta verificabile sul sito. Il team di Yacht Design può aiutarti.', unavailable:'L’assistente non è disponibile al momento. Puoi contattare il team di Yacht Design.', limit:'L’assistente ha raggiunto il limite di richieste. Riprova più tardi o visita Contatti.', you:'Tu'},
  en:{intro:'I’m Nauta, Yacht Design’s virtual guide. Have a question? I answer using information published on the website.', example:'Where is Yacht Design based?', input:'Write a question', send:'Send', close:'Close', sources:'Sources', contact:'Contact', privacy:'Please don’t share personal or confidential information.', waiting:'Searching the site…', noAnswer:'I couldn’t find a verifiable answer on the site. The Yacht Design team can help.', unavailable:'The assistant is currently unavailable. You can contact the Yacht Design team.', limit:'The assistant has reached its request limit. Try again later or visit Contact.', you:'You'},
  fr:{intro:'Je suis Nauta, le guide virtuel de Yacht Design. Une question ? Je réponds à partir des informations publiées sur le site.', example:'Où se trouve le siège de Yacht Design ?', input:'Écrivez une question', send:'Envoyer', close:'Fermer', sources:'Sources', contact:'Contacts', privacy:'Ne saisissez pas de données personnelles ou confidentielles.', waiting:'Recherche sur le site…', noAnswer:'Je n’ai pas trouvé de réponse vérifiable sur le site. L’équipe Yacht Design peut vous aider.', unavailable:'L’assistant est indisponible pour le moment. Vous pouvez contacter l’équipe Yacht Design.', limit:'L’assistant a atteint sa limite de requêtes. Réessayez plus tard ou consultez la page Contacts.', you:'Vous'},
  es:{intro:'Soy Nauta, la guía virtual de Yacht Design. ¿Tienes alguna pregunta? Respondo con información publicada en el sitio web.', example:'¿Dónde está la sede de Yacht Design?', input:'Escribe una pregunta', send:'Enviar', close:'Cerrar', sources:'Fuentes', contact:'Contacto', privacy:'No incluyas datos personales ni confidenciales.', waiting:'Buscando en el sitio…', noAnswer:'No he encontrado una respuesta verificable en el sitio. El equipo de Yacht Design puede ayudarte.', unavailable:'El asistente no está disponible en este momento. Puedes contactar con el equipo de Yacht Design.', limit:'El asistente ha alcanzado el límite de solicitudes. Vuelve a intentarlo más tarde o visita Contacto.', you:'Tú'},
} satisfies Record<Lang, Record<string,string>>;

function NautaAvatar() {
  return <img className="ych-nauta-avatar" src="/images/yacht/nauta-avatar.webp" width={144} height={144} alt="" decoding="async"/>;
}

export function SiteAssistant({lang, contact}:{lang:Lang; contact:string}) {
  const ids=useId(), copy=labels[lang];
  const launcher=useRef<HTMLButtonElement>(null), dialog=useRef<HTMLDialogElement>(null), field=useRef<HTMLInputElement>(null), log=useRef<HTMLDivElement>(null), pending=useRef(false);
  const [turns,setTurns]=useState<Turn[]>([]);
  const [question,setQuestion]=useState('');
  const [open,setOpen]=useState(false);
  const waiting=turns.length>0 && turns.at(-1)?.answer===undefined;
  useEffect(()=>{ if(log.current && open) log.current.scrollTop=log.current.scrollHeight; },[turns,open]);
  async function send(raw:string) {
    const submitted=raw.trim();
    if(pending.current || submitted.length<2 || submitted.length>600) return;
    pending.current=true;
    const previous=turns.at(-1)?.question;
    setQuestion('');
    setTurns(t=>[...t.slice(-19),{question:submitted}]);
    field.current?.focus();
    let answer=copy.unavailable;
    let sources:Source[]=[];
    try {
      const {client}=await import('../lib/api');
      const result=await client.yachtAssistant.ask({lang,question:submitted,previous});
      answer=result.answer??copy.noAnswer;
      sources=result.sources;
    } catch(error) {
      if ((error as {code?:string})?.code==='TOO_MANY_REQUESTS') answer=copy.limit;
    } finally {
      setTurns(t=>[...t.slice(0,-1),{question:submitted,answer,sources}]);
      pending.current=false;
    }
  }
  function submit(event:FormEvent<HTMLFormElement>) {event.preventDefault();void send(question);}
  return <>
    <button ref={launcher} type="button" className="ych-chat" aria-haspopup="dialog" aria-expanded={open} aria-controls={`${ids}-dialog`} onClick={()=>{dialog.current?.showModal();setOpen(true);field.current?.focus();}}><NautaAvatar/><span>{assistantName}</span></button>
    <dialog id={`${ids}-dialog`} ref={dialog} className="ych-assistant" lang={lang} aria-labelledby={`${ids}-title`} onClose={()=>{setOpen(false);launcher.current?.focus();}}>
      <header className="ych-assistant-head"><div className="ych-assistant-identity"><NautaAvatar/><div><span>Yacht Design</span><h2 id={`${ids}-title`}>{assistantName}</h2></div></div><button type="button" aria-label={copy.close} onClick={()=>dialog.current?.close()}><X size={21} aria-hidden="true"/></button></header>
      <div className="ych-assistant-log" ref={log} role="log" aria-live="polite" aria-relevant="additions text" aria-label={assistantName}>
        <p className="ych-assistant-intro">{copy.intro}</p>
        {!turns.length && <button type="button" className="ych-assistant-example" onClick={()=>void send(copy.example)}>{copy.example}<ArrowUpRight size={14} aria-hidden="true"/></button>}
        {turns.map((turn,i)=><div className="ych-assistant-turn" key={`${turn.question}-${i}`}>
          <p className="ych-assistant-question"><small>{copy.you}</small>{turn.question}</p>
          <div className="ych-assistant-answer"><p>{turn.answer??copy.waiting}</p>
            {!!turn.sources?.length && <div className="ych-assistant-sources"><small>{copy.sources}</small><ul>{turn.sources.map(source=><li key={source.path}><Link href={source.path} onClick={()=>dialog.current?.close()}>{source.title} <ArrowUpRight size={13} aria-hidden="true"/></Link></li>)}</ul></div>}
          </div>
        </div>)}
      </div>
      <div className="ych-assistant-foot"><form onSubmit={submit}>
        <input ref={field} value={question} onChange={event=>setQuestion(event.target.value)} type="text" required minLength={2} maxLength={600} autoComplete="off" aria-label={copy.input} aria-describedby={`${ids}-privacy`} placeholder={copy.input}/>
        <button type="submit" disabled={waiting||question.trim().length<2} aria-label={copy.send}><Send size={17} aria-hidden="true"/></button>
      </form><div className="ych-assistant-meta"><p id={`${ids}-privacy`}>{copy.privacy}</p><Link href={contact} onClick={()=>dialog.current?.close()}>{copy.contact} <ArrowUpRight size={13} aria-hidden="true"/></Link></div></div>
    </dialog>
  </>;
}
