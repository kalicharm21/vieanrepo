import type { MediaAssetKey } from './stitchImages';

export type CategorySlug = 'watches' | 'wallets' | 'eyewear' | 'perfumes' | 'beauty';

export interface CategoryInfo {
  slug: CategorySlug;
  name: string;
  aboutTitle: string;
  aboutDescription: string;
  href: string;
  image: MediaAssetKey;
  alt: string;
  contactOption: string;
}

export interface ProductGalleryItem {
  asset: MediaAssetKey;
  alt: string;
}

export interface Product {
  slug: string;
  name: string;
  mobileTitle: string;
  category: CategorySlug;
  categoryLabel: string;
  statusLabel: string;
  shortStatusLabel: string;
  badgeLabel: string;
  outOfStock?: boolean;
  priceNote: string;
  mobilePriceNote: string;
  watchStyle?: 'leather' | 'metal';
  inShopGrid: boolean;
  inWatchesGrid: boolean;
  featured: boolean;
  newestOrder: number;
  priceOrder: number;
  image: MediaAssetKey | null;
  imageAlt: string;
  pendingImageLabel?: string;
  pendingImageIcon?: 'image' | 'watch';
  gallery: ProductGalleryItem[];
  variants: string[];
  description: string;
  mobileDescription: string;
}

export const INSTAGRAM_URL = 'https://www.instagram.com/miracle.com.pk/';
export const INSTAGRAM_HANDLE = '@miracle.com.pk';

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: 'watches',
    name: 'Watches',
    aboutTitle: 'Watches',
    aboutDescription: 'Classic and modern timepieces selected for everyday wearability.',
    href: '/watches',
    image: 'cat_watches',
    alt: 'Minimalist analog watch on warm ivory linen',
    contactOption: 'Watches',
  },
  {
    slug: 'wallets',
    name: 'Wallets',
    aboutTitle: 'Wallets',
    aboutDescription: 'Slim, practical carry pieces crafted with clean silhouettes.',
    href: '/shop?category=wallets',
    image: 'cat_wallets',
    alt: 'Slim leather bifold wallet on travertine stone',
    contactOption: 'Wallets',
  },
  {
    slug: 'eyewear',
    name: 'Eyewear',
    aboutTitle: 'Eyewear & Glasses',
    aboutDescription: 'Versatile frames designed to complement daily outfits.',
    href: '/shop?category=eyewear',
    image: 'cat_eyewear',
    alt: 'Tortoiseshell sunglasses on ivory pedestal',
    contactOption: 'Eyewear & Glasses',
  },
  {
    slug: 'perfumes',
    name: 'Perfumes',
    aboutTitle: 'Perfumes',
    aboutDescription: 'Signature scents curated for lasting impression and personal taste.',
    href: '/shop?category=perfumes',
    image: 'cat_perfumes',
    alt: 'Amber glass eau de parfum bottle on ivory stone',
    contactOption: 'Perfumes',
  },
  {
    slug: 'beauty',
    name: 'Beauty & Care',
    aboutTitle: 'Beauty & Personal Care',
    aboutDescription: 'Cosmetics and personal-care essentials for everyday routines.',
    href: '/shop?category=beauty',
    image: 'cat_beauty',
    alt: 'Minimalist glass serum bottle and cream jar on travertine tray',
    contactOption: 'Beauty & Personal Care',
  },
];

export const CATEGORY_BY_SLUG: Record<CategorySlug, CategoryInfo> = CATEGORIES.reduce(
  (acc, cat) => {
    acc[cat.slug] = cat;
    return acc;
  },
  {} as Record<CategorySlug, CategoryInfo>
);

export const PRODUCTS: Product[] = [
  {
    slug: 'classic-ivory-dial-watch',
    name: 'Classic Ivory Dial Watch',
    mobileTitle: 'Classic Ivory Dial Watch',
    category: 'watches',
    categoryLabel: 'Watches',
    statusLabel: 'Demo Item',
    shortStatusLabel: 'Demo',
    badgeLabel: 'Sample Product',
    priceNote: 'Price available on enquiry',
    mobilePriceNote: 'Price on enquiry',
    watchStyle: 'leather',
    inShopGrid: true,
    inWatchesGrid: true,
    featured: true,
    newestOrder: 1,
    priceOrder: 4,
    image: 'cat_watches',
    imageAlt: 'Classic Ivory Dial Watch',
    gallery: [
      { asset: 'cat_watches', alt: 'Watch front view' },
      { asset: 'watch_detail_alt', alt: 'Watch dial close-up' },
      { asset: 'about_atelier', alt: 'Watch lifestyle styling' },
    ],
    variants: ['Tan Leather', 'Espresso Brown', 'Brushed Steel'],
    description:
      'A clean, understated timepiece designed for everyday versatility. This sample listing demonstrates how product photography, variants, and direct WhatsApp ordering will work when live inventory is added.',
    mobileDescription:
      'A refined everyday timepiece. Tap the WhatsApp button below to confirm live pricing, current availability, and delivery details.',
  },
  {
    slug: 'espresso-slim-leather-bifold',
    name: 'Espresso Slim Leather Bifold',
    mobileTitle: 'Espresso Slim Bifold',
    category: 'wallets',
    categoryLabel: 'Wallets',
    statusLabel: 'Demo Item',
    shortStatusLabel: 'Demo',
    badgeLabel: 'Sample Product',
    priceNote: 'Price available on enquiry',
    mobilePriceNote: 'Price on enquiry',
    inShopGrid: true,
    inWatchesGrid: false,
    featured: true,
    newestOrder: 2,
    priceOrder: 2,
    image: 'cat_wallets',
    imageAlt: 'Espresso Slim Leather Bifold',
    gallery: [
      { asset: 'cat_wallets', alt: 'Wallet front view' },
      { asset: 'hero_lifestyle', alt: 'Wallet styled flat-lay' },
      { asset: 'about_atelier', alt: 'Wallet everyday carry edit' },
    ],
    variants: ['Espresso Brown', 'Matte Black', 'Warm Saddle'],
    description:
      'A slim, structured bifold wallet crafted with clean silhouettes and practical everyday card organization. This sample listing demonstrates how leather pieces, finishes, and direct WhatsApp ordering appear in the store.',
    mobileDescription:
      'A slim, refined leather bifold for daily carry. Tap the WhatsApp button below to confirm live pricing, availability, and delivery details.',
  },
  {
    slug: 'tortoiseshell-sun-frame',
    name: 'Tortoiseshell Sun Frame',
    mobileTitle: 'Tortoiseshell Frame',
    category: 'eyewear',
    categoryLabel: 'Eyewear',
    statusLabel: 'Demo Item',
    shortStatusLabel: 'Demo',
    badgeLabel: 'Sample Product',
    priceNote: 'Price available on enquiry',
    mobilePriceNote: 'Price on enquiry',
    inShopGrid: true,
    inWatchesGrid: false,
    featured: true,
    newestOrder: 3,
    priceOrder: 3,
    image: 'cat_eyewear',
    imageAlt: 'Tortoiseshell Sun Frame',
    gallery: [
      { asset: 'cat_eyewear', alt: 'Sunglasses front view' },
      { asset: 'hero_lifestyle', alt: 'Eyewear flat-lay styling' },
      { asset: 'about_atelier', alt: 'Eyewear table arrangement' },
    ],
    variants: ['Classic Tortoise', 'Warm Amber', 'Matte Charcoal'],
    description:
      'Versatile sculpted sunglasses with balanced proportions designed to complement daily outfits. Reach out on WhatsApp to confirm current frame finishes, availability, and verified pricing.',
    mobileDescription:
      'Classic tortoiseshell frames suited for daily wear. Tap the WhatsApp button below to confirm live pricing, availability, and delivery details.',
  },
  {
    slug: 'amber-botanical-eau-de-parfum',
    name: 'Amber Botanical Eau de Parfum',
    mobileTitle: 'Amber Eau de Parfum',
    category: 'perfumes',
    categoryLabel: 'Perfumes',
    statusLabel: 'Demo Item',
    shortStatusLabel: 'Demo',
    badgeLabel: 'Sample Product',
    priceNote: 'Price available on enquiry',
    mobilePriceNote: 'Price on enquiry',
    inShopGrid: true,
    inWatchesGrid: false,
    featured: true,
    newestOrder: 4,
    priceOrder: 5,
    image: 'cat_perfumes',
    imageAlt: 'Amber Botanical Eau de Parfum',
    gallery: [
      { asset: 'cat_perfumes', alt: 'Perfume bottle front view' },
      { asset: 'hero_lifestyle', alt: 'Fragrance styled on stone' },
      { asset: 'cat_beauty', alt: 'Personal care pairing' },
    ],
    variants: ['50 ml', '100 ml'],
    description:
      'A signature scent curated for quiet presence and lasting impression, housed in minimalist amber glass. Message our team on WhatsApp to confirm fragrance notes, bottle sizes, and live pricing.',
    mobileDescription:
      'A composed signature scent presented in minimalist amber glass. Tap below to confirm live pricing, stock, and delivery details on WhatsApp.',
  },
  {
    slug: 'botanical-serum-cream-set',
    name: 'Botanical Serum & Cream Set',
    mobileTitle: 'Serum & Cream Set',
    category: 'beauty',
    categoryLabel: 'Beauty & Care',
    statusLabel: 'Demo Item',
    shortStatusLabel: 'Demo',
    badgeLabel: 'Sample Product',
    priceNote: 'Price available on enquiry',
    mobilePriceNote: 'Price on enquiry',
    inShopGrid: true,
    inWatchesGrid: false,
    featured: false,
    newestOrder: 5,
    priceOrder: 1,
    image: 'cat_beauty',
    imageAlt: 'Botanical Serum and Cream Set',
    gallery: [
      { asset: 'cat_beauty', alt: 'Serum and cream set view' },
      { asset: 'cat_perfumes', alt: 'Amber glass apothecary pairing' },
      { asset: 'about_atelier', alt: 'Everyday essentials edit' },
    ],
    variants: ['Everyday Duo', 'Gift Boxed Set'],
    description:
      'A calm, pared-back personal-care pairing bringing together a glass dropper serum and daily cream jar. Connect directly on WhatsApp to check ingredient details, availability, and pricing.',
    mobileDescription:
      'A minimalist serum and cream pairing for everyday routines. Tap below to confirm live pricing, availability, and delivery details on WhatsApp.',
  },
  {
    slug: 'heritage-mesh-strap-watch',
    name: 'Heritage Mesh Strap Watch',
    mobileTitle: 'Heritage Mesh Watch',
    category: 'watches',
    categoryLabel: 'Watches',
    statusLabel: 'Demo Item',
    shortStatusLabel: 'Demo',
    badgeLabel: 'Sample Product',
    priceNote: 'Price available on enquiry',
    mobilePriceNote: 'Price on enquiry',
    watchStyle: 'metal',
    inShopGrid: true,
    inWatchesGrid: false,
    featured: false,
    newestOrder: 6,
    priceOrder: 6,
    image: null,
    imageAlt: 'Heritage Mesh Strap Watch',
    pendingImageLabel: 'Product photography pending',
    pendingImageIcon: 'image',
    gallery: [],
    variants: ['Silver Mesh', 'Champagne Mesh'],
    description:
      'A slender everyday watch fitted with a finely woven metal mesh bracelet. Studio photography for this sample listing is pending upload—message us on WhatsApp to request live photos and current stock.',
    mobileDescription:
      'A slender timepiece with a woven mesh bracelet. Tap below to request preview photos and confirm availability on WhatsApp.',
  },
  {
    slug: 'champagne-index-dress-watch',
    name: 'Champagne Index Dress Watch',
    mobileTitle: 'Champagne Dress Watch',
    category: 'watches',
    categoryLabel: 'Watches',
    statusLabel: 'Demo Item',
    shortStatusLabel: 'Demo',
    badgeLabel: 'Sample Product',
    priceNote: 'Price available on enquiry',
    mobilePriceNote: 'Price on enquiry',
    watchStyle: 'leather',
    inShopGrid: false,
    inWatchesGrid: true,
    featured: false,
    newestOrder: 2,
    priceOrder: 5,
    image: 'watch_detail_alt',
    imageAlt: 'Champagne Index Dress Watch',
    gallery: [
      { asset: 'watch_detail_alt', alt: 'Watch dial macro view' },
      { asset: 'cat_watches', alt: 'Watch full profile' },
      { asset: 'about_atelier', alt: 'Watch lifestyle styling' },
    ],
    variants: ['Warm Tan Leather', 'Espresso Brown'],
    description:
      'Refined dress timepiece highlighting slim champagne-toned indices, clean hands, and balanced lugs on a supple leather strap. Confirm live availability and pricing directly via WhatsApp.',
    mobileDescription:
      'Refined dress watch with delicate champagne indices and leather strap. Tap below to confirm pricing and availability on WhatsApp.',
  },
  {
    slug: 'brushed-steel-everyday-watch',
    name: 'Brushed Steel Everyday Watch',
    mobileTitle: 'Brushed Steel Watch',
    category: 'watches',
    categoryLabel: 'Watches',
    statusLabel: 'Out of Stock Demo',
    shortStatusLabel: 'Out of Stock',
    badgeLabel: 'Out of Stock Demo',
    outOfStock: true,
    priceNote: 'Availability confirmed via WhatsApp',
    mobilePriceNote: 'Confirm via WhatsApp',
    watchStyle: 'metal',
    inShopGrid: false,
    inWatchesGrid: true,
    featured: false,
    newestOrder: 3,
    priceOrder: 6,
    image: null,
    imageAlt: 'Brushed Steel Everyday Watch',
    pendingImageLabel: 'Image pending upload',
    pendingImageIcon: 'watch',
    gallery: [],
    variants: ['Brushed Steel', 'Two-Tone Champagne'],
    description:
      'An understated everyday watch finished in brushed stainless steel. This sample listing previews an out-of-stock state—reach out on WhatsApp to confirm upcoming restock dates or alternative pieces.',
    mobileDescription:
      'Everyday brushed steel timepiece currently awaiting restock confirmation. Tap below to enquire on WhatsApp.',
  },
];

export const DEFAULT_PRODUCT_SLUG = 'classic-ivory-dial-watch';

export function getProductBySlug(slug: string | undefined): Product | undefined {
  if (!slug) return undefined;
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getRelatedProducts(currentSlug: string, count = 3): Product[] {
  const candidates = PRODUCTS.filter((p) => p.slug !== currentSlug && p.image !== null);
  return candidates.slice(0, count);
}

export const INSTAGRAM_GALLERY: { asset: MediaAssetKey; alt: string }[] = [
  { asset: 'watch_detail_alt', alt: 'Close-up of minimalist watch dial' },
  { asset: 'cat_perfumes', alt: 'Signature amber fragrance bottle' },
  { asset: 'cat_eyewear', alt: 'Classic tortoiseshell eyewear' },
  { asset: 'cat_beauty', alt: 'Personal care serum and cream' },
];

export const CONTACT_FAQS = [
  {
    question: 'How do I place an order?',
    answer:
      'Browse any category, open the product you like, and tap "Enquire / Order on WhatsApp" to confirm availability and complete your order directly.',
  },
  {
    question: 'Why do some items say "Price available on enquiry"?',
    answer:
      "This storefront concept uses sample items until Miracle Store's live inventory and verified pricing are added by the store owner.",
  },
  {
    question: 'Can I request additional product photos?',
    answer:
      'Yes. Reach out on WhatsApp or Instagram DM (@miracle.com.pk) and our team can share close-up views before you decide.',
  },
  {
    question: 'How are delivery details shared?',
    answer:
      'Delivery timelines and charges are confirmed clearly during your WhatsApp enquiry prior to dispatch.',
  },
];

export function buildWhatsAppEnquiryMessage(productName: string, variant?: string): string {
  if (variant) {
    return `Hello Miracle Store, I would like to enquire about ${productName} (${variant}). Could you please share availability, pricing, and delivery details?`;
  }
  return `Hello Miracle Store, I would like to enquire about ${productName}. Could you please share availability, pricing, and delivery details?`;
}
