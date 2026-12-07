export type CreationCategory =
  | 'Toutes'
  | 'Collection Homme & Cortège'
  | 'Grands Boubous & Tenues d’Apparat'
  | 'Édition Studio Signature'
  | 'Collection Contemporaine Urbaine';

export interface CreationItem {
  id: string;
  name: string;
  category: Exclude<CreationCategory, 'Toutes'>;
  image: string;
  alt: string;
  description: string;
  fabricNote?: string;
}

export const CREATION_CATEGORIES: CreationCategory[] = [
  'Toutes',
  'Collection Homme & Cortège',
  'Grands Boubous & Tenues d’Apparat',
  'Édition Studio Signature',
  'Collection Contemporaine Urbaine',
];

/**
 * Catalogue modulaire des créations.
 * Pour ajouter un nouveau modèle, ajoutez simplement un objet dans ce tableau.
 */
export const CREATIONS_CATALOG: CreationItem[] = [
  // Ligne 1 : Collection Homme & Cortège
  {
    id: 'creation-homme-01',
    name: 'Tunique Longue Champagne Brodée Or',
    category: 'Collection Homme & Cortège',
    image: '/assets/aistudio/EF46A291-5A78-43E0-B117-52549FCA081D_7c08f83b.png',
    alt: 'Ensemble tunique longue champagne avec broderies dorées au col et plastron',
    description:
      'Ensemble deux pièces ton champagne à coupe droite fluide, rehaussé d’une broderie fine dorée au col et le long de l’ouverture.',
    fabricNote: 'Confection sur-mesure · Broderie col & plastron',
  },
  {
    id: 'creation-homme-02',
    name: 'Ensemble Blanc Immaculé Brodé',
    category: 'Collection Homme & Cortège',
    image: '/assets/aistudio/7062EF35-32B4-4A92-9C96-3A84CB0B8183_862b5f8b.png',
    alt: 'Ensemble tunique et pantalon blanc pur avec motifs géométriques brodés',
    description:
      'Tunique blanche structurée à manches boutonnées, ornée de fins losanges brodés et de boutons contrastants le long du buste.',
    fabricNote: 'Coton noble · Finitions poignets soignées',
  },
  {
    id: 'creation-homme-03',
    name: 'Ensemble Azur & Turquoise Graphique',
    category: 'Collection Homme & Cortège',
    image: '/assets/aistudio/CBCE8253-68BB-4BA1-A897-8109C3138526_1d0f59bd.png',
    alt: 'Ensemble manches courtes bleu ciel et turquoise à découpe graphique moderne',
    description:
      'Chemise manches courtes bleu glacier animée d’un empiècement graphique turquoise et blanc, associée à un pantalon coordonné.',
    fabricNote: 'Coupe contemporaine · Empiècement bicolore',
  },
  {
    id: 'creation-homme-04',
    name: 'Ensemble Nuit & Empiècement Graphique',
    category: 'Collection Homme & Cortège',
    image: '/assets/aistudio/D8613A49-6468-4F1C-8E6E-5A96F787C9C6_facab05c.png',
    alt: 'Ensemble bleu nuit avec empiècement asymétrique rose poudré et motif imprimé',
    description:
      'Tunique bleu nuit à col officier soulignée d’un jeu d’empiècements géométriques asymétriques et galon chevron contrastant.',
    fabricNote: 'Col officier · Découpe asymétrique',
  },
  {
    id: 'creation-homme-05',
    name: 'Ensemble Noir Signature Poche Dorée',
    category: 'Collection Homme & Cortège',
    image: '/assets/aistudio/7CB34FF1-1AF5-471C-9C50-4613892926D8_82e2ad2e.png',
    alt: 'Ensemble noir minimaliste avec poche poitrine encadrée de broderies dorées',
    description:
      'Silhouette noire épurée à patte de boutonnage dissimulée, signée d’une poche géométrique brodée de fils or et argent.',
    fabricNote: 'Noir profond · Poche signature brodée',
  },
  {
    id: 'creation-homme-06',
    name: 'Ensemble Brun Texturé Plastron Tissé',
    category: 'Collection Homme & Cortège',
    image: '/assets/aistudio/84B25C65-5995-40C5-97A9-696A04715983_ddd73fba.png',
    alt: 'Ensemble marron chocolat finement rayé avec galon central tissé',
    description:
      'Tissu texturé brun chocolat à fines rayures ton sur ton, rehaussé d’un galon vertical tissé aux reflets bronze.',
    fabricNote: 'Étoffe texturée · Galon artisanal',
  },
  {
    id: 'creation-homme-07',
    name: 'Tunique Longue Ivoire Épurée',
    category: 'Collection Homme & Cortège',
    image: '/assets/aistudio/5D5BC5AD-E4F9-4FF1-BAC5-B90A90537519_56aa0c56.png',
    alt: 'Tunique longue ivoire minimaliste sur pantalon assorti',
    description:
      'Ligne sobre et lumineuse en tissu ivoire satiné mat, coupe longue fentes latérales et boutonnage invisible.',
    fabricNote: 'Tombé fluide · Ligne minimaliste',
  },
  {
    id: 'creation-homme-08',
    name: 'Collection Cortège Trio Prestige',
    category: 'Collection Homme & Cortège',
    image: '/assets/aistudio/8F9B6F27-A363-46EC-A443-B0DFFDD5E011_47055ffd.png',
    alt: 'Trio de tenues coordonnées pour cérémonie en tons blanc, crème et ivoire',
    description:
      'Harmonie de trois modèles de cortège coordonnés en nuances blanc et ivoire, entre patte géométrique, étoiles brodées et bandes verticales.',
    fabricNote: 'Tenues de cortège · Coordination sur-mesure',
  },
  {
    id: 'creation-homme-09',
    name: 'Ensemble Écru Patte Géométrique',
    category: 'Collection Homme & Cortège',
    image: '/assets/aistudio/FB709232-280D-4E2A-8F4B-B10735CAF503_9b2a4867.png',
    alt: 'Ensemble écru avec patte de boutonnage géométrique sable',
    description:
      'Tunique blanc cassé structurée par une patte de boutonnage graphique en empiècements sable et boutons assortis.',
    fabricNote: 'Coupe ajustée · Patte graphique',
  },
  {
    id: 'creation-homme-10',
    name: 'Duo Cérémonie Ivoire & Blanc',
    category: 'Collection Homme & Cortège',
    image: '/assets/aistudio/89573B58-D527-4649-8378-651F951B9260_77476c5b.png',
    alt: 'Duo de tenues cérémonielles blanches et ivoires coordonnées',
    description:
      'Deux silhouettes complémentaires alliant col officier, empiècement sable et broderies verticales fines pour vos réceptions.',
    fabricNote: 'Duo harmonisé · Détails brodés',
  },
  {
    id: 'creation-homme-11',
    name: 'Ensemble Bleu Acier Rayures Fines',
    category: 'Collection Homme & Cortège',
    image: '/assets/aistudio/585D6E34-BAF8-4AAC-AF3A-60C62237AD7C_4efc8ea4.png',
    alt: 'Ensemble gris-bleu acier à fines rayures et broderie ton sur ton',
    description:
      'Ensemble contemporain gris-bleu à micro-rayures lumineuses, découpes géométriques aux épaules et broderie discrète ton sur ton.',
    fabricNote: 'Micro-rayures · Broderie ton sur ton',
  },

  // Ligne 2 : Grands Boubous & Tenues d’Apparat
  {
    id: 'creation-apparat-01',
    name: 'Boubou Enfant Sauge & Bleu Pastel',
    category: 'Grands Boubous & Tenues d’Apparat',
    image: '/assets/aistudio/IMG_7801_ed935c8a.jpeg',
    alt: 'Tenue enfant vert sauge avec plastron géométrique bleu ciel et crème',
    description:
      'Tenue enfant élégante en coton vert sauge, sublimée par un plastron structuré bleu pastel et crème aux finitions graphiques.',
    fabricNote: 'Collection Enfant · Coton doux sur-mesure',
  },
  {
    id: 'creation-apparat-02',
    name: 'Ensemble Blanc & Noir Poche Bicolore',
    category: 'Grands Boubous & Tenues d’Apparat',
    image: '/assets/aistudio/99A8DE4F-8DC7-4968-B344-B9EE203AED14_98a3a493.png',
    alt: 'Tunique blanche avec poche poitrine bleu nuit et bleu ciel sur pantalon noir',
    description:
      'Contraste affirmé entre tunique blanche épurée, poche bicolore bleu roi et azur, et pantalon noir à coupe droite.',
    fabricNote: 'Col officier · Poche graphique bicolore',
  },
  {
    id: 'creation-apparat-03',
    name: 'Ensemble Bleu Ciel Broderie Cobalt',
    category: 'Grands Boubous & Tenues d’Apparat',
    image: '/assets/aistudio/D0B0DC1B-A8DB-4669-B228-26791B8CF080_6ccf5928.png',
    alt: 'Ensemble bleu ciel rayé avec patte et poche brodées bleu cobalt',
    description:
      'Ensemble lumineux bleu ciel à rayures tissées, rehaussé d’une patte centrale et d’une poche finement brodées bleu cobalt.',
    fabricNote: 'Tissu rayé · Broderie ton sur ton cobalt',
  },
  {
    id: 'creation-apparat-04',
    name: 'Grand Boubou Lilas Plastron Carmin',
    category: 'Grands Boubous & Tenues d’Apparat',
    image: '/assets/aistudio/A859E75A-5C90-4594-8329-A2B4D27F8A18_bf9b046e.png',
    alt: 'Grand boubou en basin damassé lilas avec plastron géométrique rouge carmin',
    description:
      'Grand boubou majestueux en basin lilas irisé, illuminé par un plastron architectural rouge carmin et blanc.',
    fabricNote: 'Basin damassé · Plastron géométrique',
  },
  {
    id: 'creation-apparat-05',
    name: 'Grand Boubou Crème Broderie Losange',
    category: 'Grands Boubous & Tenues d’Apparat',
    image: '/assets/aistudio/516F99E4-3A14-49F4-9CB9-D389B2B49FF5_7bfa31cb.png',
    alt: 'Grand boubou crème ivoire avec broderies losanges dorées',
    description:
      'Drapé ample couleur crème ivoire rehaussé de broderies géométriques en losanges bronze et sable sur le plastron.',
    fabricNote: 'Étoffe fluide · Broderie artisanale bronze',
  },
  {
    id: 'creation-apparat-06',
    name: 'Tunique Longue Rose Terracotta',
    category: 'Grands Boubous & Tenues d’Apparat',
    image: '/assets/aistudio/921D66F9-0D25-4241-A5DC-EAC0CEACB39F_3e7ffdbc.png',
    alt: 'Ensemble tunique longue rose poudré terracotta avec doubles surpiqûres poitrine',
    description:
      'Silhouette raffinée teinte terracotta douce, marquée par deux lignes horizontales de surpiqûres artisanales sur le buste.',
    fabricNote: 'Fentes latérales · Surpiqûres main',
  },
  {
    id: 'creation-apparat-07',
    name: 'Grand Boubou Vert Sauge Brodé',
    category: 'Grands Boubous & Tenues d’Apparat',
    image: '/assets/aistudio/0E85C011-0FDA-4831-89A1-521C29429719_915ccae9.png',
    alt: 'Grand boubou vert sauge clair avec plastron courbe brodé vert sapin',
    description:
      'Grand boubou vert amande aux lignes courbes sculptées, orné de motifs géométriques et floraux brodés en vert profond.',
    fabricNote: 'Coupe ample · Broderie artistique',
  },
  {
    id: 'creation-apparat-08',
    name: 'Ensemble Bleu Pervenche Plastron Graphique',
    category: 'Grands Boubous & Tenues d’Apparat',
    image: '/assets/aistudio/8C80A18C-B137-47B3-8797-0483632ADBD0_8ae81f0b.png',
    alt: 'Tunique bleu pervenche manches courtes avec plastron géométrique plissé bleu et blanc',
    description:
      'Coupe moderne à épaules structurées en bleu pervenche, dotée d’un plastron plissé oblique bleu roi et blanc.',
    fabricNote: 'Plastron plissé · Coupe contemporaine',
  },
  {
    id: 'creation-apparat-09',
    name: 'Ensemble Bordeaux Broderie Géométrique',
    category: 'Grands Boubous & Tenues d’Apparat',
    image: '/assets/aistudio/C6FDB4EE-5F11-42C7-8676-9A62A076BEEB_ad5ca224.png',
    alt: 'Ensemble bordeaux prune plissé avec grand plastron brodé blanc et beige',
    description:
      'Tunique ample bordeaux à plis creux latéraux, mise en valeur par un médaillon géométrique finement brodé ton écru.',
    fabricNote: 'Plis structurés · Broderie médaillon',
  },
  {
    id: 'creation-apparat-10',
    name: 'Grand Boubou Bleu Pétrole & Noir',
    category: 'Grands Boubous & Tenues d’Apparat',
    image: '/assets/aistudio/B5D63E94-99F1-4420-A7CF-AA7B365F1A83_0ddc1539.png',
    alt: 'Grand boubou bleu pétrole avec plastron asymétrique noir et motifs étoilés blancs',
    description:
      'Grand boubou bleu pétrole à tombé fluide, signé d’un empiècement noir texturé et de motifs géométriques ajourés.',
    fabricNote: 'Empiècement contrastant · Coupe d’apparat',
  },
  {
    id: 'creation-apparat-11',
    name: 'Ensemble Lilas Damassé Plastron Or',
    category: 'Grands Boubous & Tenues d’Apparat',
    image: '/assets/aistudio/22FE9870-F5C7-4D39-87E3-FE01F30A62C5_18145d05.png',
    alt: 'Ensemble lilas en basin damassé à chevron brodé or pâle et argent',
    description:
      'Ensemble en basin damassé lilas nacré, orné d’un plastron en chevrons brodés jaune champagne et argent.',
    fabricNote: 'Basin nacré · Broderie chevron',
  },
  {
    id: 'creation-apparat-12',
    name: 'Duo Père & Fils Bleu Azur Or',
    category: 'Grands Boubous & Tenues d’Apparat',
    image: '/assets/aistudio/CB43D7B7-DD22-4145-A4C1-5BDA7F641089_22f3818c.png',
    alt: 'Tenues coordonnées père et fils en basin bleu azur brodé or',
    description:
      'Duo père et fils en basin bleu azur lumineux, coordonné par des galons géométriques et pastilles brodées couleur or.',
    fabricNote: 'Collection Père & Fils · Basin de cérémonie',
  },
  {
    id: 'creation-apparat-13',
    name: 'Grand Boubou Bleu Roi & Blanc',
    category: 'Grands Boubous & Tenues d’Apparat',
    image: '/assets/aistudio/35B054D1-CC86-4FF8-B585-9902BDF5BC65_661fac29.png',
    alt: 'Grand boubou bleu roi profond avec plastron triangulaire blanc et chéchia assortie',
    description:
      'Grand boubou bleu roi intense accompagné de sa chéchia coordonnée, structuré par un plastron à triangles brodés blancs.',
    fabricNote: 'Basin bleu roi · Chéchia coordonnée',
  },
  {
    id: 'creation-apparat-14',
    name: 'Duo Prestige Azur & Blanc Or',
    category: 'Grands Boubous & Tenues d’Apparat',
    image: '/assets/aistudio/AB5BE9FE-8F48-4BE2-92FA-6A0E12AF29DA_3b8bf6a5.png',
    alt: 'Duo de grands boubous bleu azur plastron corail et blanc cassé arabesques dorées',
    description:
      'Deux créations de cérémonie complémentaires : boubou azur à plastron géométrique corail et ensemble ivoire aux arabesques dorées.',
    fabricNote: 'Haute cérémonie · Broderies exclusives',
  },
  {
    id: 'creation-apparat-15',
    name: 'Duo Cérémonie Crème & Bleu Royal',
    category: 'Grands Boubous & Tenues d’Apparat',
    image: '/assets/aistudio/3A3AE4D6-7462-4AA7-A1DB-72B8C747352F_bd4f9b9e.png',
    alt: 'Duo composé d’une tunique crème brodée et d’un grand boubou bleu royal motifs triangles blancs',
    description:
      'Alliance de deux styles maison : tunique ivoire à fines broderies verticales et grand boubou bleu royal à plastron graphique.',
    fabricNote: 'Duo sur-mesure · Finitions haute couture',
  },

  // Ligne 3 : Édition Studio Signature
  {
    id: 'creation-studio-01',
    name: 'Ensemble Bazin Bronze Brodé Or',
    category: 'Édition Studio Signature',
    image: '/assets/aistudio/6698FD88-BD36-4A17-A2CD-1616487368D4_4fc7d194.png',
    alt: 'Ensemble en basin glacé bronze avec broderie géométrique dorée sur le plastron',
    description:
      'Ensemble en basin damassé bronze glacé, illuminé par une broderie géométrique dorée le long de l’encolure et du buste.',
    fabricNote: 'Basin glacé · Broderie géométrique or',
  },
  {
    id: 'creation-studio-02',
    name: 'Ensemble Bleu Nuit Manches Courtes',
    category: 'Édition Studio Signature',
    image: '/assets/aistudio/1AB08CC3-5A14-4766-8DB0-490A67EDAA9E_9ed22bd7.png',
    alt: 'Ensemble bleu nuit manches courtes avec galon tressé bleu ciel sur la patte et la poche',
    description:
      'Coupe estivale manches courtes en bleu nuit profond, soulignée d’un galon géométrique bleu ciel sur la patte et la poche poitrine.',
    fabricNote: 'Manches courtes · Galon tressé contrastant',
  },
  {
    id: 'creation-studio-03',
    name: 'Ensemble Noir Asymétrique Brodé',
    category: 'Édition Studio Signature',
    image: '/assets/aistudio/A3EE5E5A-59D2-42EA-ABDA-F413F09CE4CC_0ea79961.png',
    alt: 'Ensemble noir jacquard à coupe asymétrique avec broderies géométriques or et argent',
    description:
      'Tunique noire texturée à ourlet asymétrique, ornée de motifs géométriques brodés or pâle et argent sur le plastron et la poche.',
    fabricNote: 'Coupe asymétrique · Broderie or & argent',
  },
  {
    id: 'creation-studio-04',
    name: 'Ensemble Blanc Asymétrique',
    category: 'Édition Studio Signature',
    image: '/assets/aistudio/2CD2EDD6-54A8-408C-B7E3-6179706086F7_f3b8e1dc.png',
    alt: 'Ensemble blanc pur à ourlet asymétrique et surpiqûre vague argentée',
    description:
      'Silhouette blanche sculptée à pan asymétrique, animée d’une ligne de broderie ondulée argentée et de fins boutons noirs.',
    fabricNote: 'Coton structuré · Ligne ondulée argent',
  },
  {
    id: 'creation-studio-05',
    name: 'Ensemble Rouge Vif Bande Contraste',
    category: 'Édition Studio Signature',
    image: '/assets/aistudio/56B507B6-17ED-44C8-A94F-08889C690F76_e9ca3f0b.png',
    alt: 'Ensemble rouge vif manches courtes avec bandes contrastantes bleu nuit et blanc',
    description:
      'Ensemble manches courtes rouge vif à col chemise, structuré par des bandes bicolores bleu nuit et blanc sur la patte et les poches.',
    fabricNote: 'Rouge carmin · Finitions bicolores',
  },
  {
    id: 'creation-studio-06',
    name: 'Tunique Ivoire Médaillon Doré',
    category: 'Édition Studio Signature',
    image: '/assets/aistudio/8A230691-7D88-4530-8A3B-E3D40094D4EA_0c2658fe.png',
    alt: 'Tunique longue ivoire avec poche poitrine ornée d’un médaillon brodé or',
    description:
      'Tunique longue blanc cassé à boutonnage dissimulé, rehaussée d’une poche texturée ornée d’un médaillon royal brodé or.',
    fabricNote: 'Ligne épurée · Médaillon brodé or',
  },
  {
    id: 'creation-studio-07',
    name: 'Ensemble Sable Broderie Grenat',
    category: 'Édition Studio Signature',
    image: '/assets/aistudio/B55B577F-EB3C-4901-B9C3-95F3DFB039D3_8f6dd1bd.png',
    alt: 'Ensemble beige sable avec losanges brodés grenat et blanc sur la patte et la poche',
    description:
      'Ensemble ton sable doux, relevé de losanges géométriques grenat et blanc le long de la patte de boutonnage et sur la poche.',
    fabricNote: 'Teinte sable · Losanges brodés grenat',
  },
  {
    id: 'creation-studio-08',
    name: 'Ensemble Bleu Royal Surpiqûres Blanches',
    category: 'Édition Studio Signature',
    image: '/assets/aistudio/8A08161E-8CC5-40D3-B306-CB2D6303973E_7be49d51.png',
    alt: 'Ensemble bleu royal avec surpiqûres blanches, boutons nacrés et agrafe de poche',
    description:
      'Ensemble bleu royal profond souligné de fines surpiqûres blanches, boutons nacrés et détail métallique sur la poche poitrine.',
    fabricNote: 'Bleu royal · Surpiqûres contrastantes',
  },

  // Ligne 4 : Collection Contemporaine Urbaine
  {
    id: 'creation-urbaine-01',
    name: 'Ensemble Gris Chiné Ornement Noir',
    category: 'Collection Contemporaine Urbaine',
    image: '/assets/aistudio/684DFE50-1816-43E3-870D-8A0FB96E30CD_e180dd06.png',
    alt: 'Ensemble gris chiné avec motif géométrique noir et fermoir central',
    description:
      'Tunique manches longues en lin chiné gris clair, signée d’un ornement géométrique noir et boucle centrale sur le buste.',
    fabricNote: 'Lin chiné · Ornement central noir',
  },
  {
    id: 'creation-urbaine-02',
    name: 'Ensemble Noir & Blanc Graphique',
    category: 'Collection Contemporaine Urbaine',
    image: '/assets/aistudio/91BB8770-33ED-4387-9245-380BC1432304_2bc401c8.png',
    alt: 'Chemise manches courtes motif graphique noir et blanc avec empiècement épaule noir sur pantalon noir',
    description:
      'Chemise manches courtes à imprimé abstrait noir et blanc, structurée par un empiècement épaule noir et fine boucle argentée.',
    fabricNote: 'Motif graphique · Empiècement structuré',
  },
  {
    id: 'creation-urbaine-03',
    name: 'Tunique Longue Noire Courbe Argent',
    category: 'Collection Contemporaine Urbaine',
    image: '/assets/aistudio/4AD7AE05-91D7-48B0-8FD6-7DC2443F061A_e305ea5c.png',
    alt: 'Tunique longue noire fluide avec courbe perlée argentée sur la poitrine',
    description:
      'Tunique longue noire d’une grande fluidité, soulignée d’une courbe perlée argentée et d’un bouton bijou géométrique.',
    fabricNote: 'Coupe longue · Perlage argent',
  },
  {
    id: 'creation-urbaine-04',
    name: 'Ensemble Noir Empiècements Jacquard',
    category: 'Collection Contemporaine Urbaine',
    image: '/assets/aistudio/B23B707C-1840-4461-9149-33642D6CB23E_33314b8d.png',
    alt: 'Ensemble noir manches trois-quarts avec empiècements ondulés gris anthracite et surpiqûres blanches',
    description:
      'Chemise manches trois-quarts noire à découpes organiques en jacquard gris anthracite soulignées de surpiqûres blanches.',
    fabricNote: 'Jacquard anthracite · Surpiqûres contrastantes',
  },
  {
    id: 'creation-urbaine-05',
    name: 'Ensemble Menthe Douce Surpiqûres',
    category: 'Collection Contemporaine Urbaine',
    image: '/assets/aistudio/9F5FE847-B28E-4DD8-B603-0E53D9025185_da353bd6.png',
    alt: 'Ensemble vert menthe pastel manches courtes avec patte et poche texturée ton sur ton',
    description:
      'Ensemble vert menthe lumineux à manches courtes, patte finement surpiquée et poche poitrine en maille géométrique ton sur ton.',
    fabricNote: 'Manches courtes · Poche texturée',
  },
];
