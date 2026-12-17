import { useMemo, useState } from 'react';
import { Clock, MessageSquare } from 'lucide-react';
import { Link } from '../lib/router';
import { PendingPhotoFrame, SmartImage } from '../components/SmartImage';
import { PRODUCTS } from '../data/catalogue';

type StyleFilter = 'all' | 'leather' | 'metal';
type SortValue = 'newest' | 'price-asc' | 'price-desc';

const STYLE_FILTERS: { value: StyleFilter; label: string }[] = [
  { value: 'all', label: 'All Styles' },
  { value: 'leather', label: 'Leather Strap' },
  { value: 'metal', label: 'Metal Bracelet' },
];

export function CategoryWatchesPage() {
  const [emptyDemo, setEmptyDemo] = useState(false);
  const [styleFilter, setStyleFilter] = useState<StyleFilter>('all');
  const [sort, setSort] = useState<SortValue>('newest');

  const watchItems = useMemo(() => {
    if (emptyDemo) return [];
    const base = PRODUCTS.filter((p) => p.inWatchesGrid);
    const filtered =
      styleFilter === 'all' ? base : base.filter((p) => p.watchStyle === styleFilter);

    return [...filtered].sort((a, b) => {
      if (sort === 'price-asc') return a.priceOrder - b.priceOrder;
      if (sort === 'price-desc') return b.priceOrder - a.priceOrder;
      return a.newestOrder - b.newestOrder;
    });
  }, [emptyDemo, styleFilter, sort]);

  return (
    <>
      {/* Category Editorial Banner */}
      <section className="border-b border-outline bg-surface-container-low">
        <div className="max-w-[1320px] mx-auto px-gutter-md lg:px-page-margin py-gutter-xl lg:py-section-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-gutter-xs font-label text-label-sm uppercase text-on-surface-variant"
            >
              <Link to="/" className="hover:text-on-surface transition-colors duration-state-change">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <Link
                to="/shop"
                className="hover:text-on-surface transition-colors duration-state-change"
              >
                Shop
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-on-surface">Watches</span>
            </nav>

            <h1 className="font-headline text-display-md-mobile lg:text-display-md text-on-surface">
              Watches
            </h1>
            <p className="font-body text-body-md lg:text-body-lg text-on-surface-variant text-pretty max-w-prose">
              Clean dials, balanced proportions, and versatile straps—curated timepieces suited for
              daily wear and considered gifting.
            </p>

            {/* Reusable Category Layout Switcher */}
            <div className="flex flex-wrap items-center gap-gutter-xs pt-gutter-xs">
              <span className="font-label text-label-sm uppercase text-on-surface-variant mr-gutter-xs">
                Switch Category:
              </span>
              <button
                type="button"
                aria-pressed={!emptyDemo}
                onClick={() => setEmptyDemo(false)}
                className={`min-h-[30px] px-gutter-sm py-gutter-xs rounded-xs border font-label text-label-sm uppercase whitespace-nowrap transition-colors duration-state-change cursor-pointer ${
                  !emptyDemo
                    ? 'border-primary bg-primary text-on-primary'
                    : 'border-outline-variant bg-surface-container text-on-surface hover:border-primary'
                }`}
              >
                Watches (Demo)
              </button>
              <Link
                to="/shop?category=wallets"
                className="inline-flex items-center min-h-[30px] px-gutter-sm py-gutter-xs rounded-xs border border-outline-variant bg-surface-container text-on-surface font-label text-label-sm uppercase hover:border-primary transition-colors duration-state-change whitespace-nowrap"
              >
                Wallets
              </Link>
              <Link
                to="/shop?category=eyewear"
                className="inline-flex items-center min-h-[30px] px-gutter-sm py-gutter-xs rounded-xs border border-outline-variant bg-surface-container text-on-surface font-label text-label-sm uppercase hover:border-primary transition-colors duration-state-change whitespace-nowrap"
              >
                Eyewear
              </Link>
              <Link
                to="/shop?category=perfumes"
                className="inline-flex items-center min-h-[30px] px-gutter-sm py-gutter-xs rounded-xs border border-outline-variant bg-surface-container text-on-surface font-label text-label-sm uppercase hover:border-primary transition-colors duration-state-change whitespace-nowrap"
              >
                Perfumes
              </Link>
              <button
                type="button"
                aria-pressed={emptyDemo}
                onClick={() => setEmptyDemo(true)}
                className={`min-h-[30px] px-gutter-sm py-gutter-xs rounded-xs border font-label text-label-sm uppercase whitespace-nowrap transition-colors duration-state-change cursor-pointer ${
                  emptyDemo
                    ? 'border-primary bg-primary text-on-primary'
                    : 'border-outline-variant bg-surface-container text-on-surface-variant hover:border-primary'
                }`}
              >
                Empty State Preview
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[16/9] w-full overflow-hidden border border-outline bg-surface-container">
              <SmartImage
                asset="watch_detail_alt"
                alt="Macro detail of minimalist watch dial"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filters & Sorting Bar */}
      <section className="border-b border-outline bg-surface py-gutter-md">
        <div className="max-w-[1320px] mx-auto px-gutter-md lg:px-page-margin flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="font-label text-label-md uppercase text-on-surface-variant">
              Filter:
            </span>
            {STYLE_FILTERS.map((filter) => {
              const isActive = styleFilter === filter.value && !emptyDemo;
              return (
                <button
                  key={filter.value}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => {
                    setEmptyDemo(false);
                    setStyleFilter(filter.value);
                  }}
                  className={`min-h-[34px] px-gutter-md py-gutter-xs rounded-sm border font-label text-label-sm uppercase whitespace-nowrap transition-colors duration-state-change cursor-pointer ${
                    isActive
                      ? 'border-primary bg-primary text-on-primary'
                      : 'border-outline-variant bg-surface-container text-on-surface hover:border-primary'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-gutter-md">
            <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
              Showing {watchItems.length} demo {watchItems.length === 1 ? 'item' : 'items'}
            </span>
            <select
              aria-label="Sort watches"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortValue)}
              className="miracle-select min-h-[36px] bg-surface-container border border-outline-variant rounded-sm px-gutter-md py-gutter-xs font-body text-body-sm text-on-surface focus:border-primary focus:ring-0 focus:outline-none cursor-pointer"
            >
              <option value="newest">Sort: Newest</option>
              <option value="price-asc">Sort: Price (Low to High)</option>
              <option value="price-desc">Sort: Price (High to Low)</option>
            </select>
          </div>
        </div>
      </section>

      {/* Category Product Grid */}
      <section className="py-section-sm lg:py-section">
        <div className="max-w-[1320px] mx-auto px-gutter-md lg:px-page-margin">
          {watchItems.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg lg:gap-gutter-xl items-stretch">
              {watchItems.map((watch) => (
                <article
                  key={watch.slug}
                  className="bg-surface-container border border-outline flex flex-col h-full"
                >
                  <Link
                    to={`/product/${watch.slug}`}
                    className={`group aspect-[4/5] w-full overflow-hidden bg-surface-container-low block ${
                      watch.image === null ? 'border-b border-outline' : ''
                    }`}
                  >
                    {watch.image ? (
                      <SmartImage
                        asset={watch.image}
                        alt={watch.imageAlt}
                        className="group-hover:scale-105 transition-transform duration-image-hover ease-image-hover"
                      />
                    ) : (
                      <PendingPhotoFrame
                        label={watch.pendingImageLabel}
                        icon={watch.pendingImageIcon}
                      />
                    )}
                  </Link>
                  <div className="p-gutter-md lg:p-gutter-lg flex flex-col flex-1 justify-between gap-gutter-md">
                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-sm uppercase text-on-surface-variant">
                        {watch.categoryLabel} • {watch.statusLabel}
                      </span>
                      <h2 className="font-headline text-headline-sm text-on-surface">
                        <Link
                          to={`/product/${watch.slug}`}
                          className="hover:text-accent transition-colors duration-state-change"
                        >
                          {watch.name}
                        </Link>
                      </h2>
                      <p className="font-body text-body-md text-on-surface-variant">
                        {watch.priceNote}
                      </p>
                    </div>
                    <Link
                      to={`/product/${watch.slug}`}
                      className={`min-h-[40px] inline-flex items-center justify-center px-gutter-md py-gutter-sm rounded-sm transition-colors duration-state-change ${
                        watch.outOfStock
                          ? 'bg-surface-container-low border border-outline-variant text-on-surface hover:border-primary'
                          : 'bg-primary text-on-primary hover:bg-on-surface-variant'
                      }`}
                    >
                      <span className="font-label text-label-md uppercase">View Product</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="bg-surface-container border border-outline p-gutter-xl lg:p-section text-center flex flex-col items-center gap-gutter-md max-w-xl mx-auto">
              <Clock className="w-10 h-10 text-accent" strokeWidth={1.4} aria-hidden="true" />
              <h2 className="font-headline text-headline-md text-on-surface">
                This Category Is Being Updated
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                New pieces are being prepared for this collection. Reach out on WhatsApp to see what
                is currently available or arriving next.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-gutter-md pt-gutter-xs">
                <button
                  type="button"
                  onClick={() => {
                    setEmptyDemo(false);
                    setStyleFilter('all');
                  }}
                  className="min-h-[40px] bg-surface-container-low border border-outline-variant px-gutter-lg py-gutter-sm rounded-sm font-label text-label-md uppercase text-on-surface hover:border-primary transition-colors duration-state-change cursor-pointer"
                >
                  Show Watches
                </button>
                <Link
                  to="/contact?category=Watches"
                  className="min-h-[40px] inline-flex items-center gap-gutter-sm bg-primary text-on-primary px-gutter-lg py-gutter-sm rounded-sm hover:bg-on-surface-variant transition-colors duration-state-change"
                >
                  <MessageSquare className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  <span className="font-label text-label-md uppercase">Enquire on WhatsApp</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
