/**
 * Daftar Area & Cluster Apartemen / Close Area OxygenWiFi.id.
 * Hanya menyimpan informasi publik (Area + Cluster), tanpa kode vendor maupun catatan internal.
 */

export interface ApartmentAreaCluster {
  id: string;
  area: string;
  cluster: string;
}

export interface ApartmentAreaGroup {
  area: string;
  clusters: string[];
}

export const APARTMENT_AREA_GROUPS: ApartmentAreaGroup[] = [
  {
    area: 'ITC & Pusat Komersial',
    clusters: [
      'ITC Cempaka Mas',
      'ITC Kuningan',
      'ITC Mangga Dua',
      'ITC Fatmawati',
      'ITC BSD',
      'ITC Depok',
      'ITC Roxy Mas',
      'ITC Permata Hijau',
      'Orion Dusit',
      'Harco Mangga Dua',
      'Harco Mas Mangga Dua',
      'Revo Town Mall',
      'Mall Mangga Dua',
      'Mall Ambasador',
      'Mall Boxies Bogor',
    ],
  },
  {
    area: 'Capitol Park Residence',
    clusters: ['Emerald Tower', 'Sapphire Tower'],
  },
  {
    area: 'Niffaro Park',
    clusters: ['Ebony Tower', 'Mahoni', 'The Kensington'],
  },
  {
    area: 'Grand Dhika City Jatiwarna',
    clusters: ['Emerald Tower'],
  },
  {
    area: 'Mansion Pasar Baru',
    clusters: ['Mansion Pasar Baru Tower'],
  },
  {
    area: 'Kensington Kelapa Gading',
    clusters: ['Addington Tower', 'Belmont Tower', 'Cliford Tower', 'Dellington Tower'],
  },
  {
    area: 'Grand Kamala Lagoon',
    clusters: [
      'Barclay North Tower',
      'Barclay South Tower',
      'Emerald North Tower',
      'Emerald South Tower',
      'Grand Kamala Lagoon',
    ],
  },
  {
    area: 'The Park',
    clusters: ['Apartement The Park'],
  },
  {
    area: 'Symphonia',
    clusters: ['Vivaldi', 'Baroni', 'Verdi', 'Rossini Serpong', 'Mozart', 'Martinez', 'Agnesi'],
  },
  {
    area: 'M Town Signature',
    clusters: ['Jeferson Tower', 'Galaxi Tower', 'Herald Tower'],
  },
  {
    area: 'M Town Residence',
    clusters: ['A Tower', 'B Tower', 'C Tower', 'D Tower', 'E Tower', 'F Tower'],
  },
  {
    area: 'Pondok Hijau Golf',
    clusters: [
      'New Jasmine',
      'Jade',
      'Chrysocolla',
      'Ruby',
      'Sapphire',
      'Garnet',
      'Chalcedonny',
      'Crown',
      'Turquoise',
      'Aquamarine',
      'Emerald',
    ],
  },
  {
    area: 'Springs',
    clusters: ['Canary', 'Scarlate'],
  },
  {
    area: 'Summarecon Bekasi',
    clusters: [
      'Magenta',
      'Burgundy',
      'Morizen',
      'Olive',
      'Ruko Burgundy',
      'Ruko Saphire',
      'Ruko Emerald Blok UA UB UC UD UE UG',
      'Ruko Ruby Blok TA TB TC TD',
      'Ruko Sinpasa Blok A B C D E',
    ],
  },
  {
    area: 'Lanud Halim',
    clusters: ['Makasar 8', 'Makasar 9', 'Makasar 10', 'Makasar 11'],
  },
  {
    area: 'Apartement Dave',
    clusters: ['Apartement Dave'],
  },
  {
    area: 'South Hills Kuningan',
    clusters: ['South Hills Kuningan Tower'],
  },
  {
    area: 'Aeropolis',
    clusters: ['AR 3 Tower 3', 'ACR 3'],
  },
  {
    area: 'Metland',
    clusters: [
      'Metland Sevilla',
      'Metland Valeria',
      'Metland Teresta',
      'Metland Jura',
      'Metland Ruko',
      'Metland Savana',
      'Metland Golden Road',
      'Metland Victoria',
    ],
  },
  {
    area: 'Sinar Mas Land',
    clusters: [
      'Fleekhauz',
      'Fleekhauz R',
      'Myza',
      'Jadeite',
      'Alegria',
      'Alesha',
      'Amarine',
      'Anarta',
      'Anila',
      'Savia',
      "Apartemen D'Branz",
      'Apartemen Saveria',
      'Apartment Casa De Parco',
      'Apartment Marigold',
      'Asatti Garden House',
      'Askara',
      'Assana 1',
      'Assana 2',
      'Avezza',
      'Azura 1',
      'Azura 2',
      'Bisnis Area Edutown',
      'Caspia',
      'Aether',
      'Caelus',
      'De Brassia',
      'De Cajuputi',
      'De Frangipani',
      'De Heliconia',
      'De Naara',
      'De Park De Maja',
      'Demoline Greenwich Park',
      'Extreme Park BSD',
      'Foresta Albera',
      'Foresta Alevare',
      'Foresta Aria',
      'Foresta Collinare',
      'Foresta Fiore',
      'Foresta Foglio',
      'Foresta Fresco',
      'Foresta Giardina',
      'Foresta Giardina Height',
      'Foresta Naturale',
      'Foresta Placido',
      'Foresta Primavera',
      'Foresta Studento',
      'Foresta Ultimo',
      'Greenwich - Whelford',
      'Greenwich Park (Mayfield, Shefield)',
      'Greenwich Park - Whitsand',
      'Hylands - Greenwich Park',
      'ICE',
      'Inika Island',
      'Kireina',
      'Lakeside',
      'Lakewood',
      'Luxmore - Greenwich Park',
      'Mall The Breeze',
      'Nava Park - LR3 (Lancewood)',
      'Nava Park Front Office',
      'New Vivacia - The Eminent',
      'Pasar Modern',
      'Piazza Ruko',
      'Precia - The Eminent',
      'Regent Town',
      'Regentown Gold',
      'Ruko Casa De Parco',
      'Ruko Foresta Business Loft 1',
      'Ruko Foresta Business Loft 2',
      'Ruko Foresta Business Loft 3',
      'Ruko Foresta Business Loft 5',
      'Ruko Foresta Business Loft Signature',
      'Ruko Icon3',
      'Ruko The Icon',
      'SF',
      'SML Plaza',
      'The Avani Amarilla & Lavanya',
      'The Avani Chadna Anantha',
      'The Avani Deshna Divena',
      'The Avani Inika Island',
      'The Avani Nittaya Aleeka',
      'The Eminent - Prestigia Blok E',
      'The Eminent Illustria',
      'The Eminent Ingenia',
      'The Icon Eastern Cosmo',
      'The Icon Eternity',
      'The Icon Horizon Broadway',
      'The Icon Ritzone',
      'The Icon Simplicity',
      'The Icon Verdant View',
      'The Icon Verdant Ville',
      'The Icon Western Cosmo',
      'Upperwest BSD Marketing Office',
      'Vanya Ruko Westpark',
      'Vivacia 1 - The Eminent',
      'Freja',
      'Tabebuya (Impresahaus)',
      'Tabebuya (Inspirahaus)',
      'The Mozia (Aure)',
      'The Mozia (Avezza)',
      'The Mozia (Amarine)',
      'The Zora (Kazumi)',
      'The Zora (Kiyomi)',
      'The Zora (Kimora)',
      'Eonna Aerra',
      'Savasa Asa',
      'Savasa Niwa',
      'Tanakayu Jiva',
      'Tanakayu Svadhi',
      'Tanakayu Svani',
      'Tanakayu Svasti',
      'Tanakayu Vasya',
      'Naraya',
      'Adora',
    ],
  },
  {
    area: 'Gading Serpong',
    clusters: ['Sektor 1G', 'Sektor 1A'],
  },
  {
    area: 'Apartment Cervino',
    clusters: ['Cervino 1'],
  },
  {
    area: 'Apartement Scientia',
    clusters: ['Apartement Scientia'],
  },
  {
    area: 'Teras Country',
    clusters: ['Teras Country'],
  },
  {
    area: 'Apartemen Louvin Jatinangor',
    clusters: ['Apartemen Louvin Jatinangor'],
  },
  {
    area: 'Apartement Kemang Village Residence',
    clusters: ['Apartement Kemang Village Residence'],
  },
  {
    area: 'Griya Timur Indah Tambun Selatan',
    clusters: ['Griya Timur Indah Tambun Selatan'],
  },
  {
    area: 'The Wave Apartment',
    clusters: ['The Wave Apartment'],
  },
  {
    area: 'Apartement Ciputra International',
    clusters: ['Apartement Ciputra International'],
  },
  {
    area: 'Evenciio Apartemen',
    clusters: ['Evenciio Apartemen'],
  },
];

function slugifyPart(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export const APARTMENT_AREA_CLUSTERS: ApartmentAreaCluster[] = APARTMENT_AREA_GROUPS.flatMap(
  (group) =>
    group.clusters.map((cluster) => ({
      id: `${slugifyPart(group.area)}--${slugifyPart(cluster)}`,
      area: group.area,
      cluster,
    }))
);

export const TOTAL_APARTMENT_AREAS = APARTMENT_AREA_GROUPS.length;
export const TOTAL_APARTMENT_CLUSTERS = APARTMENT_AREA_CLUSTERS.length;
