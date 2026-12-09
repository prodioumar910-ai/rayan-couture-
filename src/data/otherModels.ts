export interface OtherModelItem {
  id: string;
  name: string;
  image: string;
  alt: string;
}

export interface OtherModelRow {
  id: string;
  direction: 'left' | 'right';
  durationSec: number;
  items: OtherModelItem[];
}

export const OTHER_MODEL_ROWS: OtherModelRow[] = [
  {
    id: 'ligne-1',
    direction: 'left',
    durationSec: 36,
    items: [
      {
        id: 'autre-01',
        name: 'Ensemble Noir Broderie Or Royale',
        image: '/assets/aistudio/52b97aab-e240-49ed-9bc9-ad48c1833ba4_dda3bc6f.jpeg',
        alt: 'Ensemble noir manches longues avec galon central et motif arabesque doré',
      },
      {
        id: 'autre-02',
        name: 'Grand Boubou Gris Perle Brodé Noir',
        image: '/assets/aistudio/46ccd3b3-1841-45eb-8188-5776165f9896_8b8f7ca3.jpeg',
        alt: 'Grand boubou gris perle orné de motifs floraux noirs brodés',
      },
      {
        id: 'autre-03',
        name: 'Ensemble Saharienne Bleu Nuit',
        image: '/assets/aistudio/38f53ca9-3ca7-4802-8c9b-9c245e3058e0_faad4f72.jpeg',
        alt: 'Ensemble bleu nuit coupe saharienne manches courtes à quatre poches plaquées',
      },
      {
        id: 'autre-04',
        name: 'Ensemble Noir Médaillon Doré',
        image: '/assets/aistudio/f1c61378-eee8-48c8-aa22-68871e5eae4d_0fa6835f.jpeg',
        alt: 'Tunique noire ample manches courtes avec médaillon circulaire brodé or',
      },
      {
        id: 'autre-05',
        name: 'Ensemble Gris Clair Plastron Tricolore',
        image: '/assets/aistudio/01d1ae09-06b9-4561-8fa7-f1ee4bc6428a_0ebd78a2.jpeg',
        alt: 'Ensemble gris clair à plastron arrondi noir, bleu roi et blanc',
      },
      {
        id: 'autre-06',
        name: 'Tunique Longue Dorée Piquée',
        image: '/assets/aistudio/8c76cd89-e80a-459f-8821-9613a7b7809b_25d57044.jpeg',
        alt: 'Tunique longue dorée à micro-motifs tissés et poche coordonnée',
      },
      {
        id: 'autre-07',
        name: 'Ensemble Blanc Pur Broderie Verticale',
        image: '/assets/aistudio/4fd5f9f5-546f-47d7-860e-f6a4ca84778f_0c64f684.jpeg',
        alt: 'Ensemble blanc pur manches mi-longues avec fine broderie verticale ton sur ton',
      },
    ],
  },
  {
    id: 'ligne-2',
    direction: 'right',
    durationSec: 40,
    items: [
      {
        id: 'autre-08',
        name: 'Ensemble Doré Rayures & Col Wax',
        image: '/assets/aistudio/da601d7c-8740-49c9-a237-635106911d8e_c0d53bbb.jpeg',
        alt: 'Ensemble doré rayé avec col et patte à imprimé contrastant',
      },
      {
        id: 'autre-09',
        name: 'Ensemble Sable Minimaliste',
        image: '/assets/aistudio/a32e5ad6-e3cd-45c7-9971-9b7d74f2dfff_00a60528.jpeg',
        alt: 'Ensemble sable doux coupe épurée à col officier',
      },
      {
        id: 'autre-10',
        name: 'Ensemble Camel Brodé Losanges',
        image: '/assets/aistudio/5d22d265-06dd-45a8-97a1-524d551cb079_5c940cbe.jpeg',
        alt: 'Ensemble camel avec motifs losanges géométriques brodés sur la patte et la poche',
      },
      {
        id: 'autre-11',
        name: 'Ensemble Écru Broderie Or Col & Poche',
        image: '/assets/aistudio/2077b2f4-ac5e-41d8-ad15-28d980ba89e6_ec9c5561.jpeg',
        alt: 'Ensemble écru manches courtes avec broderies dorées au col, patte et poche',
      },
      {
        id: 'autre-12',
        name: 'Ensemble Bleu Nuit Surpiqûres Blanches',
        image: '/assets/aistudio/4c0e86c8-a4f8-4e30-9ea8-fb155e16e9f7_ec1f80bb.jpeg',
        alt: 'Ensemble bleu nuit à boutons nacrés, surpiqûres blanches et détail poche doré',
      },
      {
        id: 'autre-13',
        name: 'Ensemble Chocolat Galons Géométriques',
        image: '/assets/aistudio/657301be-ff7f-404a-8bda-705aae43cc8c_61305f43.jpeg',
        alt: 'Ensemble marron chocolat avec galons tissés aux manches et à la poche',
      },
      {
        id: 'autre-14',
        name: 'Ensemble Blanc Côtélé Boubou Moderne',
        image: '/assets/aistudio/ec8202c8-d93f-4504-b334-20140c42e6ba_6c3a633f.jpeg',
        alt: 'Ensemble blanc en maille ajourée texturée à col rond',
      },
    ],
  },
  {
    id: 'ligne-3',
    direction: 'left',
    durationSec: 37,
    items: [
      {
        id: 'autre-15',
        name: 'Tunique Longue Sable Ganse Marron',
        image: '/assets/aistudio/5f1260b8-5b8f-4930-b285-f63074a364a8_67f3f80d.jpeg',
        alt: 'Tunique longue sable soulignée d’un fin passepoil marron',
      },
      {
        id: 'autre-16',
        name: 'Ensemble Bleu Nuit Lignes Géométriques',
        image: '/assets/aistudio/1141fb89-d6ae-4af7-a9bb-f6d7300d6694_801f8edf.jpeg',
        alt: 'Ensemble bleu nuit manches courtes avec lignes horizontales et carrés brodés',
      },
      {
        id: 'autre-17',
        name: 'Ensemble Crème & Brun Empiècements Carrés',
        image: '/assets/aistudio/d41e8256-5da5-4d29-9c5b-9964388f61c1_5f90140d.jpeg',
        alt: 'Tunique crème coupe ample avec poche à carrés contrastants et pantalon marron',
      },
      {
        id: 'autre-18',
        name: 'Chemise Noire Patte & Col Doré',
        image: '/assets/aistudio/4073fcc8-1712-41c7-82e1-f9c32bc373f2_96ab3179.jpeg',
        alt: 'Chemise noire manches longues avec col, poignets et patte imprimés dorés',
      },
      {
        id: 'autre-19',
        name: 'Ensemble Chocolat Rayures Fines',
        image: '/assets/aistudio/1be66255-ddf8-452a-98c1-d72435567e00_9a868f28.jpeg',
        alt: 'Ensemble marron chocolat finement rayé avec galon central brodé',
      },
      {
        id: 'autre-20',
        name: 'Ensemble Noir Galon Tissé Or',
        image: '/assets/aistudio/3ecdcffa-6bda-4e56-883b-fde8b996aaca_d8ea6b82.jpeg',
        alt: 'Ensemble noir à galon central et poche bordée de motifs géométriques or',
      },
      {
        id: 'autre-21',
        name: 'Tunique Longue Bleu Azur Cordon',
        image: '/assets/aistudio/9c308897-e430-48e2-bb65-748f0eab138e_2314c425.jpeg',
        alt: 'Tunique longue bleu azur à cordon central tressé et plis discrets',
      },
    ],
  },
  {
    id: 'ligne-4',
    direction: 'right',
    durationSec: 41,
    items: [
      {
        id: 'autre-22',
        name: 'Ensemble Rose Poudré & Empiècements Noirs',
        image: '/assets/aistudio/6ad29458-74ea-4bcd-b85b-3de137a2fe16_8c880f49.jpeg',
        alt: 'Ensemble rose poudré avec empiècements noirs structurés et bouton bijou',
      },
      {
        id: 'autre-23',
        name: 'Ensemble Marron Foncé Broderie Grecque',
        image: '/assets/aistudio/cff6a27a-9ea4-4758-b573-2f1a65810b7e_d06e7fb7.jpeg',
        alt: 'Ensemble marron foncé à motifs géométriques dorés sur la patte et la poche',
      },
      {
        id: 'autre-24',
        name: 'Ensemble Bleu Roi Ganse Blanche & Chéchia',
        image: '/assets/aistudio/05fa62dc-74a6-4431-81d1-f487db82e14e_4fe5328d.jpeg',
        alt: 'Ensemble bleu roi manches courtes à ganse blanche et chéchia coordonnée',
      },
      {
        id: 'autre-25',
        name: 'Chemise Anthracite & Pantalon Gris Perle',
        image: '/assets/aistudio/2094ba64-8e3b-40cc-ab31-8dcac5f4378c_4fed982d.jpeg',
        alt: 'Chemise gris anthracite ornée de perles et mouchoir de poche sur pantalon gris clair',
      },
      {
        id: 'autre-26',
        name: 'Ensemble Gris Perle Plastron Plissé Noir',
        image: '/assets/aistudio/2915f2fd-b141-491e-b8d2-b7d1e2dc43f0_4df8443d.jpeg',
        alt: 'Ensemble gris perle avec plastron plissé souligné d’un chevron noir et blanc',
      },
      {
        id: 'autre-27',
        name: 'Ensemble Gris Ardoise Poche Broderie Losanges',
        image: '/assets/aistudio/8f329678-d60c-4124-a210-dcc3d36c6ab5_d256f5fe.jpeg',
        alt: 'Ensemble gris ardoise manches longues à poche ornée de losanges brodés noirs',
      },
      {
        id: 'autre-28',
        name: 'Ensemble Bleu Acier Plis Chevrons',
        image: '/assets/aistudio/f99c85ee-ddbd-428f-bdfe-9a0ac9a01558_8dbb56e5.jpeg',
        alt: 'Ensemble bleu acier structuré par des plis chevrons sur le buste',
      },
    ],
  },
  {
    id: 'ligne-5',
    direction: 'left',
    durationSec: 38,
    items: [
      {
        id: 'autre-29',
        name: 'Ensemble Blanc & Bleu Nuit Graphique',
        image: '/assets/aistudio/8a50c2b6-1dae-43fe-950e-66170acb3591_9c3cda2f.jpeg',
        alt: 'Ensemble blanc à découpes géométriques bleu nuit et taupe',
      },
      {
        id: 'autre-30',
        name: 'Ensemble Beige & Bande Noire',
        image: '/assets/aistudio/07209e00-39c1-4303-bfd2-67d9c1d904be_b26d5971.jpeg',
        alt: 'Ensemble beige manches courtes à bande noire aux épaules et patte brodée',
      },
      {
        id: 'autre-31',
        name: 'Ensemble Bicolore Sable & Camel',
        image: '/assets/aistudio/1aa2354b-df56-46d6-aa2a-6d5215b0c216_f88bbe13.jpeg',
        alt: 'Ensemble bicolore sable et camel à découpes courbes modernes',
      },
      {
        id: 'autre-32',
        name: 'Ensemble Rayé Doré & Col Wax',
        image: '/assets/aistudio/341ded91-69c9-40e3-99b9-cf299785cdf9_b28e5a33.jpeg',
        alt: 'Ensemble doré à fines rayures et finitions col imprimées',
      },
      {
        id: 'autre-33',
        name: 'Ensemble Sable Empiècement Bleu Nuit',
        image: '/assets/aistudio/f626c9e1-a568-416a-91cb-b81e3c33b99e_bf7cf30d.jpeg',
        alt: 'Ensemble sable à empiècement bleu nuit et poche graphique',
      },
      {
        id: 'autre-34',
        name: 'Ensemble Bicolore Olive & Crème',
        image: '/assets/aistudio/4b0b78a6-0840-45b0-92a8-94a2b44cda90_b79ae93a.jpeg',
        alt: 'Ensemble asymétrique vert olive et crème à rayures obliques',
      },
      {
        id: 'autre-35',
        name: 'Ensemble Anthracite Encolure Brodée',
        image: '/assets/aistudio/7bcfbd9a-4190-47f3-96be-65c9e7584de2_b60bfa9a.jpeg',
        alt: 'Ensemble gris anthracite à encolure et manches brodées blanc et noir',
      },
    ],
  },
];

export const ALL_OTHER_MODEL_ITEMS: OtherModelItem[] = OTHER_MODEL_ROWS.flatMap(
  (row) => row.items
);
