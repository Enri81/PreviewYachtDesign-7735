import registry from '../../shared/yacht-routes.json';
import type { Lang } from '../queries/wordpress';
export const routes=registry as (Omit<(typeof registry)[number],'lang'>&{lang:Lang})[];
export type YachtRoute=(typeof routes)[number];
export const langs:Lang[]=['it','en','fr','es'];
export const page=(key:string, lang:Lang)=>routes.find(r=>r.key===key&&r.lang===lang);
export const url=(key:string,lang:Lang)=>page(key,lang)?.path??page('home',lang)!.path;
export const asset=(name:string)=>`/images/yacht/${name}.webp`;
export const phases=(lang:Lang)=>Array.from({length:8},(_,i)=>page(`phase${i+1}`,lang)!);
export const services=['design','molds','carbon','infusion','painting','composites'];
export const images:Record<string,string>={company:'factory',services:'hero',design:'design',molds:'molds',carbon:'carbon',infusion:'infusion',painting:'painting',composites:'composites',new:'new',models:'model',seats:'seller-cockpit',cycle:'factory'};
export const modelStages:Record<Lang,string[]>={
 it:['Ricezione delle specifiche digitali','Progettazione e percorsi di fresatura','Preparazione di telaio e polistirolo','Fresatura CNC a 5 assi','Finitura del modello e laminazione dello stampo'],
 en:['Receiving the digital specifications','Design and programming the toolpaths','Preparing the frame and polystyrene','Five-axis CNC milling','Finishing the model and laminating the mould'],
 fr:['Réception des spécifications numériques','Conception et programmation des parcours d’outil','Préparation du châssis et du polystyrène','Fraisage CNC à cinq axes','Finition du modèle et stratification du moule'],
 es:['Recepción de las especificaciones digitales','Diseño y programación de trayectorias de fresado','Preparación del bastidor y del poliestireno','Fresado CNC de cinco ejes','Acabado del modelo y laminado del molde'],
};
export const normalize=(s:string)=>s==='/'?s:s.replace(/\/$/,'')+'/';
