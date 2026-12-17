import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  ExternalLink,
  MessageSquare,
  Package,
} from 'lucide-react';
import { Link } from '../lib/router';
import { SmartImage } from '../components/SmartImage';
import {
  CATEGORIES,
  INSTAGRAM_GALLERY,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PRODUCTS,
} from '../data/catalogue';

export function HomePage() {
  const featuredProducts = PRODUCTS.filter((p) => p.featured);

  return (
    <>
      {/* Desktop Hero Section (matches 1._Homepage.html) */}
      <section className="hidden lg:block border-b border-outline bg-surface-container-low">
        <div className="max-w-[1320px] mx-auto px-page-margin py-section grid grid-cols-12 gap-gutter-xl items-center">
          <div className="col-span-5 flex flex-col gap-gutter-lg">
            <span className="font-label text-label-md uppercase text-on-surface-variant">
              Curated Lifestyle &amp; Accessories
            </span>
            <h1 className="font-headline text-display-lg text-on-surface text-balance">
              Everyday Essentials. Elevated.
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty max-w-prose">
              Discover Miracle Store—a thoughtful edit of watches, leather wallets, eyewear,
              signature fragrances, and personal-care essentials designed to bring quiet confidence
              to your daily routine.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <Link
                to="/shop"
                className="inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary px-gutter-lg py-gutter-md rounded-sm border border-primary hover:bg-on-surface-variant hover:border-on-surface-variant transition-colors duration-state-change whitespace-nowrap shrink-0"
              >
                <span className="font-label text-label-lg uppercase">Explore Collection</span>
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center justify-center gap-gutter-sm bg-surface-container text-on-surface px-gutter-lg py-gutter-md rounded-sm border border-outline-variant hover:border-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
              >
                <span className="font-label text-label-lg uppercase">Discover Miracle</span>
              </Link>
            </div>
          </div>

          <div className="col-span-7">
            <div className="aspect-[16/10] w-full overflow-hidden border border-outline bg-surface-container">
              <SmartImage
                asset="hero_lifestyle"
                alt="Curated flat-lay of Miracle Store watch, leather wallet, eyewear, and perfume on warm ivory stone"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Hero Section (matches 7a._Mobile_Experience___Home.html) */}
      <section className="lg:hidden border-b border-outline bg-surface-container-low">
        <div className="aspect-[4/3] w-full overflow-hidden border-b border-outline bg-surface-container">
          <SmartImage asset="hero_lifestyle" alt="Miracle Store lifestyle essentials" />
        </div>
        <div className="px-gutter-md py-gutter-lg flex flex-col gap-gutter-sm">
          <span className="font-label text-label-sm uppercase text-on-surface-variant">
            Curated Essentials
          </span>
          <h1 className="font-headline text-display-lg-mobile text-on-surface text-balance">
            Everyday Essentials. Elevated.
          </h1>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            Watches, leather wallets, eyewear, perfumes, and personal care curated for modern
            living.
          </p>
          <div className="pt-gutter-xs">
            <Link
              to="/shop"
              className="w-full min-h-[44px] inline-flex items-center justify-center bg-primary text-on-primary px-gutter-lg py-gutter-md rounded-sm font-label text-label-lg uppercase hover:bg-on-surface-variant transition-colors duration-state-change"
            >
              <span>Explore Collection</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Desktop Shop by Category (matches 1._Homepage.html) */}
      <section className="hidden lg:block py-section border-b border-outline">
        <div className="max-w-[1320px] mx-auto px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-row items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md uppercase text-on-surface-variant">
                Departments
              </span>
              <h2 className="font-headline text-headline-lg text-on-surface">Shop by Category</h2>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg uppercase text-on-surface hover:text-accent transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              <span>View Full Catalogue</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-5 gap-gutter-lg items-stretch">
            {CATEGORIES.map((category) => (
              <Link
                key={category.slug}
                to={category.href}
                className="group bg-surface-container border border-outline hover:border-accent transition-colors duration-state-change flex flex-col h-full"
              >
                <div className="aspect-[3/4] w-full overflow-hidden bg-surface-container-low">
                  <SmartImage
                    asset={category.image}
                    alt={category.alt}
                    className="group-hover:scale-105 transition-transform duration-image-hover ease-image-hover"
                  />
                </div>
                <div className="p-gutter-md flex items-center justify-between gap-gutter-sm">
                  <h3 className="font-headline text-headline-sm text-on-surface">
                    {category.name}
                  </h3>
                  <ArrowUpRight
                    className="w-4 h-4 text-on-surface-variant group-hover:text-on-surface transition-colors duration-state-change shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile Thumb-Accessible Category Browsing (matches 7a) */}
      <section className="lg:hidden py-gutter-lg border-b border-outline">
        <div className="px-gutter-md flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-lg-mobile text-on-surface">
            Browse Categories
          </h2>
          <div className="flex flex-wrap gap-gutter-sm">
            {CATEGORIES.map((category) => (
              <Link
                key={category.slug}
                to={category.href}
                className="inline-flex items-center min-h-[40px] px-gutter-md py-gutter-sm rounded-sm bg-surface-container border border-outline-variant hover:border-primary font-label text-label-sm uppercase text-on-surface transition-colors duration-state-change whitespace-nowrap"
              >
                {category.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Collection & Demo New Arrivals — Desktop */}
      <section className="hidden lg:block py-section border-b border-outline bg-surface-container-low">
        <div className="max-w-[1320px] mx-auto px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-row items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center gap-gutter-sm">
                <span className="font-label text-label-md uppercase text-on-surface-variant">
                  Featured Collection
                </span>
                <span
                  role="status"
                  className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-xs bg-surface-container-low border border-outline text-on-surface-variant"
                >
                  <span className="font-label text-label-md uppercase">Sample Preview</span>
                </span>
              </div>
              <h2 className="font-headline text-headline-lg text-on-surface">
                New Arrivals (Demo Selection)
              </h2>
            </div>
            <p className="font-body text-body-sm text-on-surface-variant max-w-md">
              Representative sample pieces showing how Miracle Store inventory will appear once live
              pricing and stock are added.
            </p>
          </div>

          <div className="grid grid-cols-4 gap-gutter-lg items-stretch">
            {featuredProducts.map((product) => (
              <article
                key={product.slug}
                className="bg-surface-container border border-outline flex flex-col h-full"
              >
                <Link
                  to={`/product/${product.slug}`}
                  className="group aspect-[4/5] w-full overflow-hidden bg-surface-container-low block"
                >
                  {product.image && (
                    <SmartImage
                      asset={product.image}
                      alt={product.imageAlt}
                      className="group-hover:scale-105 transition-transform duration-image-hover ease-image-hover"
                    />
                  )}
                </Link>
                <div className="p-gutter-md flex flex-col flex-1 justify-between gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-on-surface-variant uppercase">
                      {product.categoryLabel} • {product.statusLabel}
                    </span>
                    <h3 className="font-headline text-headline-sm text-on-surface">
                      <Link
                        to={`/product/${product.slug}`}
                        className="hover:text-accent transition-colors duration-state-change"
                      >
                        {product.name}
                      </Link>
                    </h3>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {product.priceNote}
                    </p>
                  </div>
                  <Link
                    to={`/product/${product.slug}`}
                    className="inline-flex items-center justify-between pt-gutter-sm border-t border-outline font-label text-label-md uppercase text-on-surface hover:text-accent transition-colors duration-state-change"
                  >
                    <span>View Product</span>
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile Two-Column Product Grid (matches 7a) */}
      <section className="lg:hidden py-gutter-lg border-b border-outline">
        <div className="px-gutter-md flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm">
            <h2 className="font-headline text-headline-lg-mobile text-on-surface">
              Featured (Demo)
            </h2>
            <Link
              to="/shop"
              className="font-label text-label-sm uppercase text-on-surface-variant hover:text-on-surface py-1"
            >
              View All
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-gutter-sm items-stretch">
            {featuredProducts.map((product) => (
              <article
                key={product.slug}
                className="bg-surface-container border border-outline flex flex-col h-full"
              >
                <Link
                  to={`/product/${product.slug}`}
                  className="aspect-[4/5] w-full overflow-hidden bg-surface-container-low block"
                >
                  {product.image && <SmartImage asset={product.image} alt={product.imageAlt} />}
                </Link>
                <div className="p-gutter-sm flex flex-col flex-1 justify-between gap-gutter-xs">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm uppercase text-on-surface-variant">
                      {product.categoryLabel}
                    </span>
                    <h3 className="font-headline text-title-md text-on-surface">
                      <Link to={`/product/${product.slug}`}>{product.mobileTitle}</Link>
                    </h3>
                  </div>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {product.mobilePriceNote}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Shop With Miracle */}
      <section className="py-section-sm lg:py-section border-b border-outline">
        <div className="max-w-[1320px] mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-lg lg:gap-gutter-xl">
          <div className="max-w-xl flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md uppercase text-on-surface-variant">
              Our Approach
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              Why Shop With Miracle
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md lg:gap-gutter-lg">
            <div className="bg-surface-container border border-outline p-gutter-lg flex flex-col gap-gutter-sm">
              <BadgeCheck className="w-7 h-7 text-accent" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="font-headline text-headline-sm text-on-surface">
                Thoughtful Curation
              </h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Every piece across watches, wallets, eyewear, fragrances, and personal care is
                selected for everyday wearability and understated craft.
              </p>
            </div>

            <div className="bg-surface-container border border-outline p-gutter-lg flex flex-col gap-gutter-sm">
              <MessageSquare className="w-7 h-7 text-accent" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="font-headline text-headline-sm text-on-surface">
                Personal WhatsApp Guidance
              </h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Ask questions, request additional product photos, or confirm current availability
                directly with our team before placing an order.
              </p>
            </div>

            <div className="bg-surface-container border border-outline p-gutter-lg flex flex-col gap-gutter-sm">
              <Package className="w-7 h-7 text-accent" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="font-headline text-headline-sm text-on-surface">
                Transparent Ordering
              </h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Clear product presentation without marketplace clutter, making it simple to discover
                items and enquire at your own pace.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Miracle Store Split */}
      <section className="py-section-sm lg:py-section border-b border-outline bg-surface-container-low">
        <div className="max-w-[1320px] mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] w-full overflow-hidden border border-outline bg-surface-container">
              <SmartImage
                asset="about_atelier"
                alt="Curated Miracle Store accessories arranged on a wooden and linen table"
                loading="lazy"
              />
            </div>
          </div>
          <div className="lg:col-span-6 flex flex-col gap-gutter-md lg:pl-gutter-xl">
            <span className="font-label text-label-md uppercase text-on-surface-variant">
              About Miracle Store
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              From Instagram Community to Digital Flagship
            </h2>
            <p className="font-body text-body-md lg:text-body-lg text-on-surface-variant text-pretty">
              Built around our growing community at {INSTAGRAM_HANDLE}, Miracle Store brings
              together timeless accessories and personal-care staples in a calm, easy-to-browse
              catalogue.
            </p>
            <div className="pt-gutter-sm">
              <Link
                to="/about"
                className="inline-flex items-center gap-gutter-xs font-label text-label-lg uppercase text-on-surface border-b border-primary pb-1 hover:text-accent hover:border-accent transition-colors duration-state-change"
              >
                <span>Read Our Story</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Instagram-Inspired Visual Gallery */}
      <section className="py-section-sm lg:py-section border-b border-outline">
        <div className="max-w-[1320px] mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-lg lg:gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md uppercase text-on-surface-variant">
                {INSTAGRAM_HANDLE}
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                In the Frame
              </h2>
            </div>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg uppercase text-on-surface hover:text-accent transition-colors duration-state-change whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <span>Follow on Instagram</span>
              <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-sm lg:gap-gutter-md">
            {INSTAGRAM_GALLERY.map((item) => (
              <a
                key={item.asset}
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${item.alt} on Instagram`}
                className="group aspect-square overflow-hidden border border-outline bg-surface-container block"
              >
                <SmartImage
                  asset={item.asset}
                  alt={item.alt}
                  loading="lazy"
                  className="group-hover:scale-105 transition-transform duration-image-hover ease-image-hover"
                />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact / WhatsApp CTA Band */}
      <section className="py-section-sm lg:py-section bg-surface-container">
        <div className="max-w-[1320px] mx-auto px-gutter-md lg:px-page-margin flex flex-col items-center text-center gap-gutter-md">
          <span className="font-label text-label-md uppercase text-on-surface-variant">
            Direct Assistance
          </span>
          <h2 className="font-headline text-display-md-mobile lg:text-display-md text-on-surface text-balance max-w-2xl">
            Have a question about an item?
          </h2>
          <p className="font-body text-body-md lg:text-body-lg text-on-surface-variant max-w-xl text-pretty">
            Reach out directly on WhatsApp for pricing, availability, and personalised
            recommendations.
          </p>
          <div className="pt-gutter-sm">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary px-gutter-xl py-gutter-md rounded-sm border border-primary hover:bg-on-surface-variant hover:border-on-surface-variant transition-colors duration-state-change whitespace-nowrap"
            >
              <MessageSquare className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              <span className="font-label text-label-lg uppercase">Enquire on WhatsApp</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
