export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  topic: string;
}

/**
 * Questions fréquentes configurables.
 * Ajoutez, modifiez ou réordonnez les entrées ci-dessous sans toucher au reste du site.
 */
export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    topic: 'Sur-mesure',
    question: 'Comment commander une création sur-mesure ?',
    answer:
      'Contactez-nous directement via WhatsApp ou par téléphone au +223 77 62 38 77 pour convenir d’un premier échange, choisir votre modèle ou concevoir une pièce unique selon vos mesures.',
  },
  {
    id: 'faq-2',
    topic: 'Délais',
    question: 'Quel est le délai moyen de confection ?',
    answer:
      'Selon la complexité des broderies et le choix des matières, comptez généralement entre 1 et 3 semaines. Pour les événements urgents, un accompagnement prioritaire peut être étudié lors de la prise de rendez-vous.',
  },
  {
    id: 'faq-3',
    topic: 'Matières',
    question: 'Fournissez-vous les tissus ou puis-je apporter le mien ?',
    answer:
      'L’atelier vous propose une sélection raffinée de basins damassés, soies, crêpes et velours, mais réalise également vos créations à partir de vos propres tissus.',
  },
  {
    id: 'faq-4',
    topic: 'Essayages',
    question: 'Les retouches et essayages sont-ils inclus ?',
    answer:
      'Oui. Chaque tenue sur-mesure bénéficie d’essayages intermédiaires et d’ajustements précis afin de garantir un tombé irréprochable le jour J.',
  },
  {
    id: 'faq-5',
    topic: 'Cérémonies',
    question: 'Réalisez-vous des tenues pour mariages et cortèges ?',
    answer:
      'Nous concevons des tenues d’apparat pour les mariés, leurs familles et leurs invités, avec possibilité d’harmoniser les couleurs et motifs de broderie.',
  },
  {
    id: 'faq-6',
    topic: 'Distance',
    question: 'Est-il possible de commander à distance ?',
    answer:
      'Tout à fait. Nous vous guidons pas à pas par appel vidéo ou WhatsApp pour la prise de mesures et le suivi des étapes de confection jusqu’à la livraison.',
  },
];
