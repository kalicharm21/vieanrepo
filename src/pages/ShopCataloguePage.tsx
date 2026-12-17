import { useEffect, useMemo, useState } from 'react';
import { MessageSquare, Package, Search, X } from 'lucide-react';
import { Link, useRouter } from '../lib/router';
import { PendingPhotoFrame, SmartImage } from '../components/SmartImage';
import { PRODUCTS, type CategorySlug } from '../data/catalogue';

type FilterValue = 'all' | CategorySlug | 'empty-demo';
type SortValue = 'newest' | 'price-asc' | 'price-desc';

const FILTER_TABS: { value: FilterValue; label: string; muted?: boolean }[] = [
  { value: 'all', label: 'All' },
  { value: 'watches', label: 'Watches' },
  { value: 'wallets', label: 'Wallets' },
  { value: 'eyewear', label: 'Eyewear' },
  { value: 'perfumes', label: 'Perfumes' },
  { value: 'beauty', label: 'Beauty & Care' },
  { value: 'empty-demo', label: 'Preview Empty State', muted: true },
];

const VALID_CATEGORIES = new Set<FilterValue>(FILTER_TABS.map((t) => t.value));

export function ShopCataloguePage() {
  const { location, navigate } = useRouter();

  const initialCategory = (): FilterValue => {
    const raw = (location.params.get('category') || 'all').toLowerCase() as FilterValue;
    return VALID_CATEGORIES.has(raw) ? raw : 'all';
  };

  const [category, setCategory] = useState<FilterValue>(initialCategory);
  const [query, setQuery] = useState(() => location.params.get('q') || '');
  const [sort, setSort] = useState<SortValue>('newest');

  // Keep state synced when clicking navbar/footer category links or submitting global search
  useEffect(() => {
    const rawCat = (location.params.get('category') || 'all').toLowerCase() as FilterValue;
    setCategory(VALID_CATEGORIES.has(rawCat) ? rawCat : 'all');
    setQuery(location.params.get('q') ?? '');
  }, [location.search]);

  const updateCategory = (next: FilterValue) => {
    setCategory(next);
    const params = new URLSearchParams();
    if (next !== 'all') params.set('category', next);
    if (query.trim() && next !== 'empty-demo') params.set('q', query.trim());
    const qs = params.toString();
    navigate(qs ? `/shop?${qs}` : '/shop', { replace: true, preserveScroll: true });
  };

  const updateQuery = (nextQ: string) => {
    setQuery(nextQ);
    if (category === 'empty-demo' && nextQ.trim()) {
      setCategory('all');
    }
  };

  const resetFilters = () => {
    setCategory('all');
    setQuery('');
    setSort('newest');
    navigate('/shop', { replace: true, preserveScroll: true });
  };

  const visibleProducts = useMemo(() => {
    if (category === 'empty-demo') return [];
    const shopItems = PRODUCTS.filter((p) => p.inShopGrid);
    const q = query.trim().toLowerCase();

    const filtered = shopItems.filter((item) => {
      const catMatch = category === 'all' || item.category === category;
      const searchMatch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return catMatch && searchMatch;
    });

    return [...filtered].sort((a, b) => {
      if (sort === 'price-asc') return a.priceOrder - b.priceOrder;
      if (sort === 'price-desc') return b.priceOrder - a.priceOrder;
      return a.newestOrder - b.newestOrder;
    });
  }, [category, query, sort]);

  return (
    <>
      {/* Page Heading & Category Navigation */}
      <section className="border-b border-outline bg-surface-container-low py-gutter-xl lg:py-section-sm">
        <div className="max-w-[1320px] mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md uppercase text-on-surface-variant">
              Catalogue
            </span>
            <h1 className="font-headline text-display-md-mobile lg:text-display-md text-on-surface">
              All Collections
            </h1>
            <p className="font-body text-body-md text-on-surface-variant max-w-prose">
              Browse sample items across Miracle Store&apos;s core categories. Real product pricing
              and availability will appear here as inventory is added.
            </p>
          </div>

          {/* Filter & Search Controls */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md pt-gutter-sm border-t border-outline">
            <div
              className="flex flex-wrap items-center gap-gutter-sm"
              role="tablist"
              aria-label="Filter by category"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = category === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => updateCategory(tab.value)}
                    className={`min-h-[36px] px-gutter-md py-gutter-xs rounded-sm border font-label text-label-md uppercase whitespace-nowrap transition-colors duration-state-change cursor-pointer ${
                      isActive
                        ? 'border-primary bg-primary text-on-primary'
                        : tab.muted
                        ? 'border-outline-variant bg-surface-container text-on-surface-variant hover:border-primary'
                        : 'border-outline-variant bg-surface-container text-on-surface hover:border-primary'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-sm shrink-0">
              <div className="relative flex items-center">
                <Search
                  aria-hidden="true"
                  className="w-4 h-4 text-on-surface-variant absolute left-3 pointer-events-none"
                  strokeWidth={1.7}
                />
                <input
                  id="catalogue-search"
                  type="search"
                  value={query}
                  onChange={(e) => updateQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full sm:w-64 min-h-[38px] bg-surface-container border border-outline-variant rounded-sm pl-10 pr-8 py-gutter-xs font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-0 focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setQuery('')}
                    className="absolute right-2 inline-flex items-center justify-center w-6 h-6 text-on-surface-variant hover:text-on-surface cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" strokeWidth={1.8} aria-hidden="true" />
                  </button>
                )}
              </div>

              <select
                aria-label="Sort products"
                value={sort}
                onChange={(e) => setSort(e.target.value as SortValue)}
                className="miracle-select min-h-[38px] bg-surface-container border border-outline-variant rounded-sm px-gutter-md py-gutter-xs font-body text-body-md text-on-surface focus:border-primary focus:ring-0 focus:outline-none cursor-pointer"
              >
                <option value="newest">Sort: Newest</option>
                <option value="price-asc">Sort: Price (Low to High)</option>
                <option value="price-desc">Sort: Price (High to Low)</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-section-sm lg:py-section">
        <div className="max-w-[1320px] mx-auto px-gutter-md lg:px-page-margin">
          {visibleProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg lg:gap-gutter-xl items-stretch">
              {visibleProducts.map((product) => (
                <article
                  key={product.slug}
                  className="bg-surface-container border border-outline flex flex-col h-full"
                >
                  <Link
                    to={`/product/${product.slug}`}
                    className={`group aspect-[4/5] w-full overflow-hidden bg-surface-container-low block ${
                      product.image === null ? 'border-b border-outline' : ''
                    }`}
                  >
                    {product.image ? (
                      <SmartImage
                        asset={product.image}
                        alt={product.imageAlt}
                        className="group-hover:scale-105 transition-transform duration-image-hover ease-image-hover"
                      />
                    ) : (
                      <PendingPhotoFrame
                        label={product.pendingImageLabel}
                        icon={product.pendingImageIcon}
                      />
                    )}
                  </Link>
                  <div className="p-gutter-md lg:p-gutter-lg flex flex-col flex-1 justify-between gap-gutter-md">
                    <div className="flex flex-col gap-gutter-xs">
                      <div className="flex items-center justify-between gap-gutter-sm">
                        <span className="font-label text-label-sm text-on-surface-variant uppercase">
                          {product.categoryLabel}
                        </span>
                        <span className="font-label text-label-sm text-on-surface-variant uppercase">
                          {product.statusLabel}
                        </span>
                      </div>
                      <h2 className="font-headline text-headline-sm text-on-surface">
                        <Link
                          to={`/product/${product.slug}`}
                          className="hover:text-accent transition-colors duration-state-change"
                        >
                          {product.name}
                        </Link>
                      </h2>
                      <p className="font-body text-body-md text-on-surface-variant">
                        {product.priceNote}
                      </p>
                    </div>
                    <Link
                      to={`/product/${product.slug}`}
                      className="min-h-[40px] inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary px-gutter-md py-gutter-sm rounded-sm hover:bg-on-surface-variant transition-colors duration-state-change"
                    >
                      <span className="font-label text-label-md uppercase">View Product</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="bg-surface-container border border-outline p-gutter-xl lg:p-section text-center flex flex-col items-center gap-gutter-md max-w-xl mx-auto">
              <Package className="w-10 h-10 text-accent" strokeWidth={1.4} aria-hidden="true" />
              <h2 className="font-headline text-headline-md text-on-surface">
                Collection Arriving Soon
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                No items are currently listed under this selection. Message us on WhatsApp to
                enquire about upcoming pieces or request something specific.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-gutter-md pt-gutter-xs">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="min-h-[40px] bg-surface-container-low border border-outline-variant px-gutter-lg py-gutter-sm rounded-sm font-label text-label-md uppercase text-on-surface hover:border-primary transition-colors duration-state-change cursor-pointer"
                >
                  Reset Filters
                </button>
                <Link
                  to="/contact"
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
