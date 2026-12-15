import { ORPCError } from '@orpc/server';
import { z } from 'zod';
import sanitize from 'sanitize-html';
import { base } from '../__core/app';
import routes from '../../shared/yacht-routes.json';

type Item = {id:number;slug:string;status:string;link:string;date:string;title:{rendered:string};content:{rendered:string;protected?:boolean};excerpt?:{rendered:string}};
const clean = (html: string) => sanitize(html,{ allowedTags:['p','h2','h3','h4','h5','ul','ol','li','blockquote','figure','figcaption','table','thead','tbody','tr','td','th','strong','em','b','i','br','a','hr'], allowedAttributes:{a:['href','title']}, allowedSchemes:['https','mailto','tel'], allowProtocolRelative:false, transformTags:{h1:'h2'} });
const text = (html:string) => sanitize(html,{allowedTags:[],allowedAttributes:{}}).replaceAll('&amp;','&').replaceAll('&#8217;','’').replaceAll('&quot;','"').replaceAll('&#038;','&');
const cached = new Map<string,{expires:number;data:unknown}>();
async function read<T>(path:string):Promise<T>{
  const hit=cached.get(path);if(hit&&hit.expires>Date.now())return hit.data as T;
  try {
    const endpoint=process.env.WORDPRESS_API_BASE_URL;
    if(!endpoint)throw Error('Missing WordPress endpoint');
    const url = new URL(path,new URL(endpoint.endsWith('/')?endpoint:`${endpoint}/`));
    const response = await fetch(url,{method:'GET',redirect:'error',signal:AbortSignal.timeout(6500),headers:{accept:'application/json'}});
    if (response.status===404) throw new ORPCError('NOT_FOUND');
    if(!response.ok)throw Error(`WordPress ${response.status}`);
    const data=await response.json() as T;
    if(cached.size>180)cached.clear(); cached.set(path,{expires:Date.now()+90_000,data});return data;
  }catch(error){if(error instanceof ORPCError)throw error; throw new ORPCError('SERVICE_UNAVAILABLE');}
}
const fields='id,slug,status,link,date,title,content,excerpt';
function publicItem(item:Item){
 if(item.status!=='publish'||item.content?.protected)throw new ORPCError('NOT_FOUND');
 return {id:item.id,slug:item.slug,date:item.date,title:text(item.title.rendered),html:clean(item.content.rendered),excerpt:text(item.excerpt?.rendered??''),original:item.link};
}
const lang=z.enum(['it','en','fr','es']);
export const wordpress={
 page:base.input(z.object({key:z.string().max(48),lang})).handler(async({input})=>{
   const entry=routes.find(r=>r.key===input.key&&r.lang===input.lang);
   if(!entry?.id)throw new ORPCError('NOT_FOUND');
   const result=await read<Item>(`wp/v2/${entry.type}/${entry.id}?_fields=${fields}`);return publicItem(result);
 }),
};
