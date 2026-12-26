export type ProductVariant = 'balm' | 'soap' | 'oil' | 'handcream' | 'mist' | 'scrub';

export interface PreparationStep {
  title: string;
  detail: string;
}

export interface ProductPreparation {
  /** Resumen del proceso de elaboración. */
  summary: string;
  /** Tamaño del lote de ejemplo, p. ej. «Lote de 20 tubos de 4,5 g». */
  batch: string;
  steps: PreparationStep[];
}

export interface ProductNeeds {
  /** Ingredientes con sus cantidades para el lote de ejemplo. */
  ingredients: string[];
  /** Utensilios y materiales necesarios. */
  materials: string[];
}

export interface Product {
  id: string;
  index: string;
  name: string;
  shortName: string;
  category: string;
  labelLines: [string, string];
  claim: string;
  description: string;
  ingredients: string[];
  price: string;
  size: string;
  variant: ProductVariant;
  badge?: string;
  /** Fondo del panel visual (gradiente CSS). */
  background: string;
  /** Color de los elementos superpuestos sobre el panel visual. */
  overlay: 'light' | 'dark';
  img?: string;
  img2?: string;
  /** Unidades disponibles en stock (dato de ejemplo). */
  stock: number;
  /** Cómo se prepara el producto. */
  preparation: ProductPreparation;
  /** Qué se necesita para prepararlo. */
  needs: ProductNeeds;
}

export const products: Product[] = [
  {
    id: 'balsamo-de-olivo',
    index: '01',
    name: 'Bálsamo de Olivo',
    shortName: 'Olivo',
    category: 'Rostro · Labios',
    labelLines: ['BÁLSAMO', 'DE OLIVO'],
    claim: 'Abriga, repara y deja un velo de olivo.',
    description:
      'Un bálsamo untuoso que sella la hidratación de los labios y calma la piel tirante. Aceite de oliva del sur, manteca de cacao y un toque de vitamina E.',
    ingredients: ['Olivo del sur', 'Manteca de cacao', 'Vitamina E'],
    price: 'S/ 29',
    size: '4,5 g · tubo de cartón compostable',
    variant: 'balm',
    badge: 'Favorito',
    background: 'linear-gradient(155deg, #E0A17C 0%, #CC8059 58%, #B96A47 100%)',
    overlay: 'dark',
    img2: '/images/balsamo-olivo.webp',
    img: '/images/balsamo-olivo.webp',
    stock: 14,
    preparation: {
      summary:
        'Se funde en baño maría y se vierte en caliente en tubos de cartón, donde cuaja sin prisa hasta quedar firme.',
      batch: 'Lote de 20 tubos de 4,5 g',
      steps: [
        {
          title: 'Fundir las ceras',
          detail:
            'Derrite la cera de abeja, la manteca de cacao y el karité en un bol de vidrio al baño maría, a fuego bajo (unos 65 °C) y removiendo hasta que quede todo líquido.',
        },
        {
          title: 'Sumar el olivo',
          detail:
            'Retira del fuego, incorpora el aceite de oliva del sur y mezcla con movimientos suaves hasta integrar.',
        },
        {
          title: 'Aromatizar',
          detail:
            'Añade la vitamina E y las gotas de aceite esencial de naranja; integra sin batir para no meter aire.',
        },
        {
          title: 'Llenar y cuajar',
          detail:
            'Vierte la mezcla en los tubos de cartón con una manga y déjalos reposar 24 horas a temperatura ambiente hasta que solidifiquen.',
        },
        {
          title: 'Etiquetar',
          detail:
            'Cierra los tubos, coloca la etiqueta con lote y fecha y guarda el lote en un lugar fresco y seco.',
        },
      ],
    },
    needs: {
      ingredients: [
        'Aceite de oliva del sur · 45 g',
        'Manteca de cacao · 20 g',
        'Manteca de karité · 10 g',
        'Cera de abeja · 12 g',
        'Vitamina E · 5 gotas',
        'Aceite esencial de naranja · 8 gotas',
      ],
      materials: [
        'Olla y bol de vidrio para baño maría',
        'Balanza de cocina',
        'Espátula de silicona',
        'Manga de repostería',
        'Tubos de cartón de 4,5 g',
        'Etiquetas y rotulador',
      ],
    },
  },
  {
    id: 'jabon-de-sal-marina',
    index: '02',
    name: 'Sal Marina',
    shortName: 'Sal marina',
    category: 'Cuerpo · Baño',
    labelLines: ['SAL', 'MARINA'],
    claim: 'El Pacífico, convertido en espuma.',
    description:
      'Una barra artesanal que limpia sin resecar y deja la piel suave. Sal marina de la costa ileña, aceite de coco y pétalos de caléndula.',
    ingredients: ['Sal marina', 'Aceite de coco', 'Caléndula'],
    price: 'S/ 26',
    size: '100 g · envoltorio de papel',
    variant: 'soap',
    badge: 'Nuevo',
    background: 'linear-gradient(155deg, #2A6260 0%, #1B4C4B 55%, #113A3B 100%)',
    overlay: 'light',
    img2: '/images/sal-marina.png',
    img: '/images/sal-marina.png',
    stock: 9,
    preparation: {
      summary:
        'Se elabora en frío: la sal marina y la caléndula se suman a la traza y el curado lento de seis semanas hace el resto.',
      batch: 'Lote de 12 barras de 100 g',
      steps: [
        {
          title: 'Preparar la lejía',
          detail:
            'Disuelve la sosa cáustica en el agua destilada —siempre la sosa sobre el agua— en un recipiente de vidrio o acero y deja enfriar.',
        },
        {
          title: 'Mezclar los aceites',
          detail: 'Funde el aceite de coco, suma el de oliva y lleva la mezcla a unos 40 °C.',
        },
        {
          title: 'Llegar a la traza',
          detail:
            'Incorpora la lejía a los aceites y bate hasta que la mezcla espese y dibuje la traza.',
        },
        {
          title: 'Sumar la sal y la caléndula',
          detail: 'Añade la sal marina y los pétalos de caléndula y mezcla con suavidad.',
        },
        {
          title: 'Moldear y curar',
          detail:
            'Vierte en el molde de madera, corta las barras a las 24 horas y déjalas curar 6 semanas en un lugar ventilado y seco.',
        },
        {
          title: 'Envolver',
          detail: 'Envuelve cada barra en papel kraft y coloca su etiqueta.',
        },
      ],
    },
    needs: {
      ingredients: [
        'Aceite de coco · 500 g',
        'Aceite de oliva · 450 g',
        'Agua destilada · 330 g',
        'Sosa cáustica · 128 g',
        'Sal marina · 100 g',
        'Pétalos de caléndula · 15 g',
      ],
      materials: [
        'Recipiente de vidrio o acero para la lejía',
        'Balanza de precisión',
        'Olla y espátula',
        'Batidora de mano',
        'Molde de madera',
        'Guantes, gafas y mascarilla',
        'Papel kraft y etiquetas',
      ],
    },
  },
  {
    id: 'aceite-corporal-de-olivo',
    index: '03',
    name: 'Aceite Corporal de Olivo',
    shortName: 'Aceite',
    category: 'Cuerpo · Hidratación',
    labelLines: ['ACEITE', 'CORPORAL'],
    claim: 'Nutre profundo, se absorbe ligero.',
    description:
      'Aceite de oliva prensado en frío, enriquecido con romero y almendras dulces. Un masaje lento para devolverle elasticidad y calma a la piel.',
    ingredients: ['Oliva prensada en frío', 'Romero', 'Almendra dulce'],
    price: 'S/ 68',
    size: '120 ml · vidrio ámbar reutilizable',
    variant: 'oil',
    background: 'linear-gradient(155deg, #8B9560 0%, #687646 55%, #4A5932 100%)',
    overlay: 'light',
    img2: '/images/aceite-olivo.webp',
    img: '/images/aceite-olivo.webp',
    stock: 6,
    preparation: {
      summary:
        'Maceración en frío y sin calor: el romero y la almendra pasan despacio al aceite de oliva durante tres semanas.',
      batch: 'Lote de 10 frascos de 120 ml',
      steps: [
        {
          title: 'Macerar el romero',
          detail:
            'Sumerge el romero seco en el aceite de oliva dentro de un frasco de vidrio y déjalo reposar 21 días en un lugar oscuro, agitando cada dos días.',
        },
        {
          title: 'Filtrar',
          detail: 'Filtra el aceite con una gasa fina y exprime bien el romero para no perder nada.',
        },
        {
          title: 'Enriquecer',
          detail:
            'Incorpora el aceite de almendra dulce y la vitamina E, y remueve con una varilla de vidrio.',
        },
        {
          title: 'Reposar',
          detail: 'Deja reposar la mezcla 48 horas para que las grasas se integren por completo.',
        },
        {
          title: 'Envasar',
          detail: 'Llena los frascos ámbar de 120 ml con embudo, tapa y etiqueta.',
        },
      ],
    },
    needs: {
      ingredients: [
        'Aceite de oliva · 950 ml',
        'Romero seco · 70 g',
        'Aceite de almendra dulce · 400 ml',
        'Vitamina E · 20 gotas',
      ],
      materials: [
        'Frasco de vidrio ámbar para macerar',
        'Gasa para filtrar',
        'Embudo',
        'Varilla de vidrio',
        'Frascos ámbar de 120 ml con gotero',
        'Etiquetas',
      ],
    },
  },
  {
    id: 'crema-de-manos-de-algarrobo',
    index: '04',
    name: 'Crema de Manos de Algarrobo',
    shortName: 'Algarrobo',
    category: 'Manos · Cuidado diario',
    labelLines: ['CREMA', 'DE MANOS'],
    claim: 'Para manos que trabajan, crean y sostienen.',
    description:
      'Crema densa de rápida absorción con harina de algarrobo, manteca de karité y avena. Repara cutículas y devuelve la suavidad sin sensación grasa.',
    ingredients: ['Algarrobo', 'Karité', 'Avena'],
    price: 'S/ 42',
    size: '60 ml · vidrio esmerilado',
    variant: 'handcream',
    background: 'linear-gradient(155deg, #DCA97B 0%, #C18A5E 55%, #A66D47 100%)',
    overlay: 'dark',
    img2: '/images/crema-manos.png',
    img: '/images/crema-manos.png',
    stock: 11,
    preparation: {
      summary:
        'Una emulsión en dos fases: primero se infusiona el algarrobo con la avena; después se funde la fase oleosa y se unen batiendo.',
      batch: 'Lote de 10 tarros de 60 ml',
      steps: [
        {
          title: 'Infusionar',
          detail:
            'Calienta el agua destilada con la harina de algarrobo y la avena coloidal a 70 °C durante 15 minutos, removiendo de vez en cuando.',
        },
        {
          title: 'Enfriar la fase acuosa',
          detail:
            'Deja bajar la infusión a 40 °C, cuélala si hace falta y suma la glicerina y el conservante.',
        },
        {
          title: 'Fundir la fase oleosa',
          detail:
            'Derrite la manteca de karité, el aceite de almendra dulce y la cera emulsionante al baño maría.',
        },
        {
          title: 'Emulsionar',
          detail:
            'Vierte la fase oleosa sobre la acuosa y bate con la batidora de mano hasta que la crema espese y quede homogénea.',
        },
        {
          title: 'Envasar y reposar',
          detail:
            'Llena los tarros de vidrio esmerilado con espátula y embudo, y deja reposar 24 horas antes de etiquetar.',
        },
      ],
    },
    needs: {
      ingredients: [
        'Agua destilada · 380 ml',
        'Harina de algarrobo · 25 g',
        'Avena coloidal · 10 g',
        'Manteca de karité · 90 g',
        'Aceite de almendra dulce · 55 g',
        'Cera emulsionante vegetal · 30 g',
        'Glicerina vegetal · 20 g',
        'Conservante natural · 6 g',
      ],
      materials: [
        'Olla y bol al baño maría',
        'Balanza de precisión',
        'Batidora de mano',
        'Termómetro de cocina',
        'Tarros de vidrio esmerilado de 60 ml',
        'Espátulas y embudo',
        'Etiquetas',
      ],
    },
  },
  {
    id: 'Baño de florecimiento',
    index: '05',
    name: 'Bruma Facial de Muña',
    shortName: 'Muña',
    category: 'Rostro · Frescor',
    labelLines: ['BRUMA', 'FACIAL'],
    claim: 'Un soplo de sierra entre olas.',
    description:
      'Agua de mar, hidrolato de muña y aloe vera para refrescar, equilibrar y despertar la piel en cualquier momento del día. También fija el maquillaje.',
    ingredients: ['Muña andina', 'Aloe vera', 'Agua de mar'],
    price: 'S/ 56',
    size: '100 ml · vidrio esmerilado',
    variant: 'mist',
    background: 'linear-gradient(155deg, #D5DEC9 0%, #B9C7AD 55%, #9FB192 100%)',
    overlay: 'dark',
    img2: '/images/bruma-muna.png',
    img: '/images/bruma-muna.png',
    stock: 18,
    preparation: {
      summary:
        'Se destila la muña al vapor y después todo se mezcla en frío, con calma, para no perder el frescor de las plantas.',
      batch: 'Lote de 10 frascos de 100 ml',
      steps: [
        {
          title: 'Destilar la muña',
          detail:
            'Cocina la muña al vapor en un alambique y recoge el hidrolato aromático.',
        },
        {
          title: 'Filtrar y diluir',
          detail:
            'Filtra el hidrolato con un filtro de 0,2 micras y mézclalo con el agua de mar diluida y el agua destilada estéril.',
        },
        {
          title: 'Sumar el aloe',
          detail:
            'Licúa la pulpa de aloe con un poco de la mezcla, cuélala y añádela al resto.',
        },
        {
          title: 'Integrar en frío',
          detail:
            'Incorpora el conservante removiendo con suavidad, sin generar espuma.',
        },
        {
          title: 'Envasar',
          detail:
            'Llena los frascos con bomba, etiqueta y guarda en un lugar fresco y oscuro.',
        },
      ],
    },
    needs: {
      ingredients: [
        'Hidrolato de muña · 500 ml',
        'Agua de mar filtrada y diluida · 250 ml',
        'Agua destilada estéril · 150 ml',
        'Pulpa de aloe vera · 100 ml',
        'Conservante natural · 8 g',
      ],
      materials: [
        'Alambique de cobre',
        'Filtro de 0,2 micras',
        'Licuadora y colador fino',
        'Depósito estéril de acero',
        'Varilla o cuchara estéril',
        'Frascos de vidrio de 100 ml con bomba',
        'Etiquetas',
      ],
    },
  },
  {
    id: 'exfoliante-de-sal-y-coco',
    index: '06',
    name: 'Exfoliante de Sal & Coco',
    shortName: 'Coco',
    category: 'Cuerpo · Renovación',
    labelLines: ['EXFOLIANTE', 'SAL & COCO'],
    claim: 'Renueva la piel con sal del Pacífico.',
    description:
      'Sal marina gruesa, aceite de coco y cáscara de almendra molidos a mano. Un pulido suave dos veces por semana para una piel lisa, nutrida y luminosa.',
    ingredients: ['Sal marina', 'Aceite de coco', 'Almendra molida'],
    price: 'S/ 48',
    size: '180 g · frasco de vidrio',
    variant: 'scrub',
    background: 'linear-gradient(155deg, #E3B29B 0%, #D2937B 55%, #BE7A63 100%)',
    overlay: 'dark',
    img2: '/images/balsamo-olivo.webp',
    img: '/images/balsamo-olivo.webp',
    stock: 7,
    preparation: {
      summary:
        'No lleva calor alto: solo se templa el aceite de coco para poder mezclarlo con la sal, la almendra y la vitamina E.',
      batch: 'Lote de 10 frascos de 180 g',
      steps: [
        {
          title: 'Tostar y moler la almendra',
          detail:
            'Tuesta la almendra y muélela en el mortero hasta obtener un grano irregular, no polvo.',
        },
        {
          title: 'Templar el coco',
          detail:
            'Funde el aceite de coco al baño maría y déjalo atemperar a unos 35 °C: debe quedar tibio, nunca caliente.',
        },
        {
          title: 'Mezclar',
          detail:
            'Une el aceite de coco con la sal marina, la almendra molida y la vitamina E hasta que la sal quede bien impregnada.',
        },
        {
          title: 'Envasar',
          detail: 'Reparte la mezcla en los frascos de vidrio y tapa bien.',
        },
        {
          title: 'Reposar',
          detail:
            'Deja reposar 12 horas para que los aceites terminen de integrarse antes de etiquetar.',
        },
      ],
    },
    needs: {
      ingredients: [
        'Sal marina gruesa · 1,2 kg',
        'Aceite de coco · 450 g',
        'Almendra molida · 150 g',
        'Vitamina E · 25 gotas',
      ],
      materials: [
        'Mortero de piedra',
        'Balanza de cocina',
        'Bol de vidrio para el baño maría',
        'Espátula de silicona',
        'Cuchara de acero',
        'Frascos de vidrio de 180 g con tapa',
        'Etiquetas',
      ],
    },
  },
];

/** Primera parte de la categoría, p. ej. «Rostro» en «Rostro · Labios». */
export function primaryCategory(category: string): string {
  return category.split('·')[0].trim();
}

/** Convierte un precio como «S/ 29» en su valor numérico (29) para ordenar. */
export function parsePrice(price: string): number {
  const cleaned = price.replace(/[^\d.,]/g, '').replace(',', '.');
  return Number.parseFloat(cleaned) || 0;
}

/** Categorías principales del catálogo, en el orden en que aparecen en los productos. */
export const productCategories = Array.from(
  new Set(products.map((product) => primaryCategory(product.category)))
);

export const contact = {
  email: 'hola@ilonature.pe',
  // Número de ejemplo (formato internacional sin «+»): reemplázalo por el real.
  whatsappNumber: '51999888777',
  address: 'Av. San Martín 480, Ilo, Moquegua, Perú',
  hours: 'Lun a vie · 9:00 – 18:00 / Sáb · 10:00 – 14:00',
  instagram: 'https://www.instagram.com/ilonature',
  instagramHandle: '@ilonature',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Ilo%2C%20Moquegua%2C%20Per%C3%BA',
};

/** Enlace de WhatsApp con mensaje prellenado (siempre hacia el número de contacto). */
export function whatsappLink(message: string): string {
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
