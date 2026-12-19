import { getMediaByIds, type MediaCategory, type MediaItem } from './media';

export interface ServiceDossier {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  isCore?: boolean;
  tagline: string;
  summary: string;
  narrative: string;
  includes: string[];
  accentTone: 'gold' | 'slate' | 'stone';
  quoteOption: string;
  portfolioCategory: MediaCategory;
  slides: MediaItem[];
}

export const serviceDossiers: ServiceDossier[] = [
  {
    slug: 'millwork',
    index: '01',
    title: 'Millwork & Cabinetry',
    shortTitle: 'Millwork',
    isCore: true,
    tagline: 'Built-in joinery, custom cabinetry, and architectural wood surfaces.',
    summary:
      'Custom kitchen and bar cabinetry, slatted wood ceilings, grand staircase paneling, illuminated shelving, built-ins, doors, and trim.',
    narrative:
      'From residential white-oak kitchens and arched wet bars to slatted acoustic ceilings, curved stair paneling, custom locker banks, and crisp interior casings—every element is fabricated, fitted, and aligned so reveal lines hold true across the entire room.',
    includes: [
      'Custom kitchen, pantry, bar & laundry cabinetry',
      'Slatted wood ceilings, coffered beams & wall paneling',
      'Illuminated floating shelves & built-in storage walls',
      'Acoustic booth paneling, locker banks & vanity millwork',
      'Interior door hanging, casings, wainscoting & trim',
    ],
    accentTone: 'gold',
    quoteOption: 'Millwork & Cabinetry',
    portfolioCategory: 'Millwork',
    slides: getMediaByIds([
      'img-5645',
      'img-3955',
      'img-5340',
      'img-5755',
      'img-5709',
      'img-5080',
      'work-04',
      'work-08',
      'img-5863',
      'img-6086',
      'img-5795',
      'img-3958',
    ]),
  },
  {
    slug: 'painting',
    index: '02',
    title: 'Painting & Wall Finishing',
    shortTitle: 'Painting',
    isCore: true,
    tagline: 'Rich matte feature walls, bright interiors, and crisp trim coatings.',
    summary:
      'Full interior wall and ceiling painting, architectural accent walls, baseboard and door coatings, and detailed surface preparation.',
    narrative:
      'Finish painting defines how light moves across every room. Khinda Limited prepares walls, molding, doors, and trim with care before applying smooth, uniform coatings—delivering deep architectural accent walls alongside bright, balanced interiors with razor-sharp cut lines.',
    includes: [
      'Full interior wall & ceiling painting',
      'Matte navy, charcoal, slate & custom feature walls',
      'Baseboards, window casings, crown molding & doors',
      'Careful surface preparation & protective masking',
      'Detail touch-ups & clean project handover',
    ],
    accentTone: 'slate',
    quoteOption: 'Painting & Wall Finishing',
    portfolioCategory: 'Painting',
    slides: getMediaByIds([
      'work-01',
      'work-13',
      'work-02',
      'work-10',
      'work-03',
      'work-11',
      'work-06',
      'img-4098',
      'img-5838',
      'work-25',
    ]),
  },
  {
    slug: 'flooring',
    index: '03',
    title: 'Flooring & Tiling',
    shortTitle: 'Flooring',
    isCore: true,
    tagline: 'Herringbone oak, wide-plank hardwood, stone tile, and epoxy systems.',
    summary:
      'Herringbone and wide-plank hardwood flooring, geometric wood-and-stone inlays, terrazzo-look tile corridors, and durable epoxy coatings.',
    narrative:
      'Floors carry the rhythm and durability of every finished space. Our installations range from warm herringbone hardwood overlooking expansive glazing and mitered hearth borders to large-format corridor tiling, glazed backsplashes, and high-visibility epoxy utility coatings.',
    includes: [
      'Herringbone, chevron & wide-plank hardwood flooring',
      'Custom geometric inlays & mitered hearth borders',
      'Large-format terrazzo-look & stone floor tiling',
      'Wall backsplashes & suite washroom tile installations',
      'Seamless commercial-style epoxy floor coatings',
    ],
    accentTone: 'stone',
    quoteOption: 'Flooring & Tiling',
    portfolioCategory: 'Flooring',
    slides: getMediaByIds([
      'img-5712',
      'img-5668',
      'img-5635',
      'img-4845',
      'img-4846',
      'work-27',
      'work-22',
      'work-14',
      'work-17',
    ]),
  },
  {
    slug: 'planning',
    index: '04',
    title: 'Project Planning & Coordination',
    shortTitle: 'Planning',
    tagline: 'Coordinated trade sequencing, clear communication, and steady oversight.',
    summary:
      'Organized scope planning, realistic scheduling, hands-on site supervision, and multi-trade alignment from consultation to walkthrough.',
    narrative:
      'Quality finishing depends on timing. Because Khinda Limited coordinates millwork, painting, flooring, and renovation scopes together, surfaces are prepped in the right sequence, sites stay orderly, and clients always know what happens next.',
    includes: [
      'Scope review & practical phasing',
      'Straightforward, consistent client communication',
      'Laser-aligned layout & on-site quality checks',
      'Coordination across carpentry, coatings & flooring',
    ],
    accentTone: 'gold',
    quoteOption: 'Multiple Trades / Full Finishing',
    portfolioCategory: 'Craftsmanship',
    slides: getMediaByIds([
      'img-5292',
      'img-5685',
      'img-7540',
      'img-5361',
      'img-5536',
      'img-3842',
    ]),
  },
  {
    slug: 'renovations',
    index: '05',
    title: 'Residential Renovations & Basements',
    shortTitle: 'Renovations',
    tagline: 'Single-room refreshes, full home renovations, and finished basements.',
    summary:
      'Kitchens, living spaces, fireplace feature builds, basement developments, and multi-room renovations managed under one team.',
    narrative:
      'Whether upgrading a kitchen, developing an unfinished basement, building a stacked-stone fireplace surround, or coordinating a full residential refresh, we bring skilled workmanship and dependable timelines to every project.',
    includes: [
      'Kitchen & living area renovations',
      'Complete basement development & finishing',
      'Stacked-stone & wood-clad fireplace surrounds',
      'Integrated cabinetry, paint & flooring upgrades',
    ],
    accentTone: 'stone',
    quoteOption: 'Residential Renovation / Basement',
    portfolioCategory: 'Renovations & Exteriors',
    slides: getMediaByIds([
      'img-4097',
      'work-28',
      'img-3660',
      'img-5709',
      'img-5842',
      'work-07',
    ]),
  },
  {
    slug: 'exteriors',
    index: '06',
    title: 'Interiors, Exteriors & Finishing',
    shortTitle: 'Exteriors',
    tagline: 'Complete interior finishing paired with decks, fencing, siding, and soffits.',
    summary:
      'Exterior installations built for Alberta and British Columbia conditions—including decks, covered patio soffits, fencing, siding, and full interior trim work.',
    narrative:
      'Our work extends beyond interior rooms to the envelope and outdoor living areas around them. From covered deck structures and soffit panels to fencing, siding, and commercial corridor refreshes, we deliver durable work completed to a high standard.',
    includes: [
      'Decks, covered patio framing & soffit installation',
      'Fencing & exterior siding work',
      'Indoor pool, washroom & corridor renovations',
      'Interior doors, jambs & final finish carpentry',
    ],
    accentTone: 'slate',
    quoteOption: 'Exterior / Decks, Fencing & Siding',
    portfolioCategory: 'Renovations & Exteriors',
    slides: getMediaByIds([
      'work-26',
      'img-6142',
      'img-6140',
      'img-5639',
      'work-20',
      'work-24',
    ]),
  },
];

export const coreServices = serviceDossiers.filter((s) => s.isCore);
export const supportingServices = serviceDossiers.filter((s) => !s.isCore);

export const processSteps = [
  {
    index: '01',
    title: 'Consultation & Scope',
    description:
      'Share your renovation goals, measurements, or finish ideas for millwork, painting, flooring, or full-space updates.',
  },
  {
    index: '02',
    title: 'Planning & Coordination',
    description:
      'We align materials, finishes, trade sequence, and a practical schedule with clear communication throughout.',
  },
  {
    index: '03',
    title: 'Skilled Execution',
    description:
      'Clean job sites, careful preparation, laser-aligned fitting, and attentive craftsmanship across every surface.',
  },
  {
    index: '04',
    title: 'Final Walkthrough',
    description:
      'Every reveal, painted edge, joint, and flooring transition is inspected together before handover.',
  },
];
