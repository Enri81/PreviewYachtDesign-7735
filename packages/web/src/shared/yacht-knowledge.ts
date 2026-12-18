export type Knowledge = {
  path: string;
  lang: 'it' | 'en' | 'fr' | 'es';
  title: string;
  text: string;
};

export const knowledgeFile = 'yacht-knowledge.json';
