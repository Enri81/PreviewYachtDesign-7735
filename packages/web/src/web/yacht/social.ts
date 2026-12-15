import type { Lang } from '../queries/wordpress';

export const instagram = 'https://www.instagram.com/yachtdesignitalia/';
export const linkedin = 'https://www.linkedin.com/company/yacht-design-srl';

type Story = { url: string; image: string; copy: Record<Lang, [title: string, summary: string]> };
export const stories: Story[] = [
  {
    url: 'https://www.instagram.com/p/DgSdmXcCD_J/', image: 'painting', copy: {
      it: ['La precisione della verniciatura', 'Preparazione e mascheratura di scafo e sovrastrutture, prima della finitura.'],
      en: ['The precision behind yacht painting', 'Preparing and masking the hull and superstructure before finishing.'],
      fr: ['La précision de la peinture', 'Préparer et masquer la coque et les superstructures avant la finition.'],
      es: ['La precisión del pintado', 'Preparación y enmascarado del casco y las superestructuras antes del acabado.'],
    },
  },
  {
    url: 'https://www.instagram.com/p/DUF21G0DMv8/', image: 'model', copy: {
      it: ['Cresce il reparto fresatura', 'Yacht Design presenta il secondo centro di fresatura CNC a cinque assi.'],
      en: ['The milling department expands', 'Yacht Design introduces its second five-axis CNC milling centre.'],
      fr: ['L’atelier de fraisage s’agrandit', 'Yacht Design présente son deuxième centre de fraisage CNC à cinq axes.'],
      es: ['Crece el taller de fresado', 'Yacht Design presenta su segundo centro de fresado CNC de cinco ejes.'],
    },
  },
  {
    url: 'https://www.instagram.com/p/DSHrMI5DPvK/', image: 'design', copy: {
      it: ['Dal CAD al modello', 'I file di progetto diventano blocchi di polistirene pronti per la fresatura.'],
      en: ['From CAD to the physical model', 'The design files become polystyrene blocks ready for milling.'],
      fr: ['De la CAO au modèle physique', 'Les fichiers de conception prennent la forme de blocs de polystyrène prêts à être fraisés.'],
      es: ['Del CAD al modelo físico', 'Los archivos de diseño se convierten en bloques de poliestireno listos para el fresado.'],
    },
  },
];
