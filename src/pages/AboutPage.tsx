import { ArrowRight, MessageSquare } from 'lucide-react';
import { Link } from '../lib/router';
import { SmartImage } from '../components/SmartImage';
import { CATEGORIES, INSTAGRAM_HANDLE } from '../data/catalogue';

export function AboutPage() {
  return (
    <>
      {/* Minimal Brand Intro */}
      <section className="border-b border-outline bg-surface-container-low py-section-sm lg:py-section">
        <div className="max-w-[1320px] mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase text-on-surface-variant">
              About Miracle Store
            </span>
            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              Curated Everyday Essentials
            </h1>
            <p className="font-body text-body-md lg:text-body-lg text-on-surface-variant text-pretty max-w-prose">
              Miracle Store is an accessories and lifestyle destination shaped around simplicity,
              product quality, and personal service. Growing from our Instagram community at{' '}
              {INSTAGRAM_HANDLE}, this storefront brings our collections together in one calm,
              organized space.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] w-full overflow-hidden border border-outline bg-surface-container">
              <SmartImage
                asset="about_atelier"
                alt="Curated Miracle Store accessories on wooden table"
              />
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-section-sm lg:py-section border-b border-outline">
        <div className="max-w-[1320px] mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-lg lg:gap-gutter-xl">
          <div className="max-w-xl flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md uppercase text-on-surface-variant">
              Our Categories
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              Five Focused Departments
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md lg:gap-gutter-lg">
            {CATEGORIES.map((category) => (
              <Link
                key={category.slug}
                to={category.href}
                className="bg-surface-container border border-outline hover:border-accent transition-colors duration-state-change p-gutter-lg flex flex-col gap-gutter-xs"
              >
                <h3 className="font-headline text-headline-sm text-on-surface">
                  {category.aboutTitle}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {category.aboutDescription}
                </p>
              </Link>
            ))}

            <div className="bg-surface-container-low border border-outline p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <p className="font-body text-body-md text-on-surface">
                Ready to browse the collection?
              </p>
              <Link
                to="/shop"
                className="inline-flex items-center gap-gutter-xs font-label text-label-lg uppercase text-on-surface border-b border-primary self-start pb-1 hover:text-accent hover:border-accent transition-colors duration-state-change"
              >
                <span>Explore Catalogue</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* The Shopping Experience */}
      <section className="py-section-sm lg:py-section bg-surface-container-low">
        <div className="max-w-[1320px] mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl">
          <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md uppercase text-on-surface-variant">
              Shopping Experience
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Simple Discovery, Direct Conversation
            </h2>
          </div>
          <div className="lg:col-span-7 flex flex-col gap-gutter-md max-w-prose">
            <p className="font-body text-body-md lg:text-body-lg text-on-surface-variant text-pretty">
              We believe online shopping should feel unhurried and clear. Browse categories at your
              own pace, inspect product details, and connect directly with us on WhatsApp whenever
              you want to confirm availability, ask for more photos, or place an order.
            </p>
            <div className="pt-gutter-sm">
              <Link
                to="/contact"
                className="inline-flex items-center gap-gutter-sm bg-primary text-on-primary px-gutter-lg py-gutter-md rounded-sm hover:bg-on-surface-variant transition-colors duration-state-change whitespace-nowrap"
              >
                <MessageSquare className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-label text-label-lg uppercase">Connect With Us</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
