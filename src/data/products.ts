import { getMediaByIds, type MediaCategory, type MediaItem } from './media';

export interface MaterialSpread {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  textures: string[];
  applications: string[];
  portfolioCategory: MediaCategory;
  quoteOption: string;
  slides: MediaItem[];
}

export const materialSpreads: MaterialSpread[] = [
  {
    id: 'millwork-materials',
    index: '01',
    eyebrow: 'MILLWORK & WOODWORK',
    title: 'Cabinetry, Veneers & Architectural Trim',
    subtitle: 'Warm oak, stained walnut, custom shelving, and precision wall profiles.',
    description:
      'Every wood surface is selected and installed to fit the architecture of the room—ranging from rift-cut oak kitchens and perforated acoustic panels to slatted ceiling baffles, locker banks, and crisp interior casings.',
    textures: [
      'Rift-cut white oak & warm stained walnut finishes',
      'Painted shaker & contemporary flat-panel doors',
      'Slatted wood ceilings & fluted island panels',
      'Perforated acoustic wood panels & floating shelves',
    ],
    applications: ['Kitchens & Pantries', 'Bars & Lounges', 'Stair Atriums', 'Closets & Built-Ins'],
    portfolioCategory: 'Millwork',
    quoteOption: 'Millwork & Cabinetry',
    slides: getMediaByIds([
      'img-5646',
      'img-3956',
      'img-5340',
      'img-5863',
      'img-5864',
      'img-5795',
      'work-08',
      'work-04',
    ]),
  },
  {
    id: 'painting-materials',
    index: '02',
    eyebrow: 'COATINGS & WALL FINISHES',
    title: 'Interior Paints, Enamels & Accent Finishes',
    subtitle: 'Deep architectural tones, luminous neutrals, and smooth trim coatings.',
    description:
      'Clean surface preparation paired with durable interior coatings across feature walls, wainscoting, ceilings, baseboards, and doors—balanced to work naturally with wood grain and daylight.',
    textures: [
      'Deep matte navy, charcoal & forest-slate walls',
      'Soft warm-white & cool-grey interior palettes',
      'Crisp trim, crown molding, casing & door enamels',
      'Accent wall molding & metallic inlay detailing',
    ],
    applications: ['Living & Dining', 'Feature Walls', 'Corridors & Entries', 'Doors & Trim'],
    portfolioCategory: 'Painting',
    quoteOption: 'Painting & Wall Finishing',
    slides: getMediaByIds([
      'work-01',
      'work-13',
      'work-02',
      'work-03',
      'work-10',
      'img-4098',
      'work-25',
    ]),
  },
  {
    id: 'flooring-materials',
    index: '03',
    eyebrow: 'FLOORING & TILE SYSTEMS',
    title: 'Hardwood, Patterned Tile & Epoxy Surfaces',
    subtitle: 'Residential warmth alongside durable utility and corridor installations.',
    description:
      'From herringbone oak planks and precision mitered hearth borders to geometric lobby inlays, terrazzo-look tile corridors, and protective epoxy coatings—every floor is laid for straight sightlines and long-term wear.',
    textures: [
      'Herringbone & wide-plank oak hardwood',
      'Geometric wood-and-stone pattern inlays',
      'Large-format terrazzo-look & glazed wall tile',
      'Seamless two-tone protective epoxy coatings',
    ],
    applications: ['Open Living Areas', 'Lobbies & Corridors', 'Baths & Backsplashes', 'Utility & Storage'],
    portfolioCategory: 'Flooring',
    quoteOption: 'Flooring & Tiling',
    slides: getMediaByIds([
      'img-5712',
      'img-4846',
      'img-5635',
      'work-22',
      'work-27',
      'img-4845',
      'work-17',
    ]),
  },
  {
    id: 'exterior-materials',
    index: '04',
    eyebrow: 'EXTERIOR & ENVELOPE FINISHES',
    title: 'Decks, Soffits, Fencing & Siding',
    subtitle: 'Practical outdoor assemblies built for Alberta and British Columbia seasons.',
    description:
      'Beyond interior finishing, Khinda Limited installs exterior decks, covered patio framing, aluminum soffits, fencing, and siding—coordinated cleanly with doors, jambs, and interior renovations.',
    textures: [
      'Exterior decking & covered roof structures',
      'Clean-line overhead aluminum soffits',
      'Wood & perimeter fencing installations',
      'Exterior siding, fascia & stone fireplace surrounds',
    ],
    applications: ['Covered Decks', 'Patios & Yards', 'Residential Exteriors', 'Fireplace Builds'],
    portfolioCategory: 'Renovations & Exteriors',
    quoteOption: 'Exterior / Decks, Fencing & Siding',
    slides: getMediaByIds([
      'work-26',
      'work-28',
      'img-6142',
      'img-6140',
      'work-20',
      'work-24',
    ]),
  },
];

export const materialProcess = [
  {
    index: '01',
    title: 'Discuss Scope',
    description:
      'Walk us through the spaces you are renovating and the atmosphere you want to achieve.',
  },
  {
    index: '02',
    title: 'Align Finishes',
    description:
      'Coordinate wood tones, paint finishes, flooring textures, and exterior materials before installation.',
  },
  {
    index: '03',
    title: 'Install & Finish',
    description:
      'Skilled fitting, coating, and finishing delivered by one accountable team serving Alberta and British Columbia.',
  },
];
