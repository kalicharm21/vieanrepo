import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Menu, MessageSquare, Search, X } from 'lucide-react';
import { Link, useRouter } from '../lib/router';
import { getProductBySlug, PRODUCTS } from '../data/catalogue';

interface HeaderProps {
  isMobileProductDetail: boolean;
  mobileSearchOpen: boolean;
  onToggleMobileSearch: () => void;
}

const NAV_ITEMS = [
  { key: 'home', label: 'Home', to: '/' },
  { key: 'shop', label: 'Shop', to: '/shop' },
  { key: 'watches', label: 'Watches', to: '/watches' },
  { key: 'wallets', label: 'Wallets', to: '/shop?category=wallets' },
  { key: 'eyewear', label: 'Eyewear', to: '/shop?category=eyewear' },
  { key: 'perfumes', label: 'Perfumes', to: '/shop?category=perfumes' },
  { key: 'contact', label: 'Contact', to: '/contact' },
] as const;

export function Header({
  isMobileProductDetail,
  mobileSearchOpen,
  onToggleMobileSearch,
}: HeaderProps) {
  const { location, navigate, goBack } = useRouter();
  const [desktopSearchOpen, setDesktopSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const desktopInputRef = useRef<HTMLInputElement>(null);

  const activeKey = useMemo(() => {
    const { pathname, params } = location;
    if (pathname === '/') return 'home';
    if (pathname === '/watches') return 'watches';
    if (pathname === '/contact') return 'contact';
    if (pathname === '/about') return null;
    if (pathname === '/shop') {
      const cat = params.get('category');
      if (cat === 'wallets' || cat === 'eyewear' || cat === 'perfumes') return cat;
      return 'shop';
    }
    if (pathname.startsWith('/product')) {
      const slug = pathname.split('/')[2];
      const product = getProductBySlug(slug);
      if (product) {
        if (product.category === 'watches') return 'watches';
        if (
          product.category === 'wallets' ||
          product.category === 'eyewear' ||
          product.category === 'perfumes'
        ) {
          return product.category;
        }
      }
      return 'watches';
    }
    return null;
  }, [location]);

  // Close menus/drawers when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
    setDesktopSearchOpen(false);
    setSearchQuery('');
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (desktopSearchOpen) {
      desktopInputRef.current?.focus();
    }
  }, [desktopSearchOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDesktopSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const quickMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    ).slice(0, 4);
  }, [searchQuery]);

  const handleDesktopSearchClick = () => {
    if (location.pathname === '/shop') {
      const el = document.getElementById('catalogue-search') as HTMLInputElement | null;
      if (el) {
        el.focus();
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
    }
    setDesktopSearchOpen((prev) => !prev);
  };

  const handleDesktopSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setDesktopSearchOpen(false);
    if (q) {
      navigate(`/shop?q=${encodeURIComponent(q)}`);
    } else {
      navigate('/shop');
    }
  };

  const handleMobileBack = () => {
    const slug = location.pathname.split('/')[2];
    const product = getProductBySlug(slug);
    const fallback = product?.category === 'watches' ? '/watches' : '/';
    goBack(fallback);
  };

  return (
    <header className="sticky top-0 z-30 bg-surface border-b border-outline">
      {/* Desktop Header (lg and up) */}
      <div className="hidden lg:flex max-w-[1320px] mx-auto px-page-margin h-20 items-center justify-between gap-gutter-lg">
        <Link to="/" className="flex items-center gap-gutter-sm shrink-0 whitespace-nowrap">
          <span className="font-headline text-headline-sm text-on-surface tracking-tight">
            MIRACLE STORE
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="flex items-center gap-gutter-xl">
          {NAV_ITEMS.map((item) => {
            const isActive = activeKey === item.key;
            return (
              <Link
                key={item.key}
                to={item.to}
                aria-current={isActive ? 'page' : undefined}
                className={`font-label text-label-md uppercase whitespace-nowrap shrink-0 transition-colors duration-state-change pb-1 ${
                  isActive
                    ? 'text-on-surface border-b-2 border-accent'
                    : 'text-on-surface-variant hover:text-on-surface border-b-2 border-transparent'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            aria-label={location.pathname === '/shop' ? 'Focus catalogue search' : 'Search products'}
            aria-expanded={desktopSearchOpen}
            onClick={handleDesktopSearchClick}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface hover:bg-surface-container-low transition-colors duration-state-change cursor-pointer"
          >
            <Search className="w-[19px] h-[19px]" strokeWidth={1.7} aria-hidden="true" />
          </button>
          <Link
            to="/contact"
            aria-label="WhatsApp and Contact"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface hover:bg-surface-container-low transition-colors duration-state-change"
          >
            <MessageSquare className="w-[19px] h-[19px]" strokeWidth={1.7} aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Expandable Desktop Search Bar */}
      {desktopSearchOpen && (
        <div className="hidden lg:block border-t border-outline bg-surface-container">
          <div className="max-w-[1320px] mx-auto px-page-margin py-gutter-md">
            <form onSubmit={handleDesktopSearchSubmit} className="flex items-center gap-gutter-md">
              <Search
                className="w-[18px] h-[18px] text-on-surface-variant shrink-0"
                strokeWidth={1.7}
                aria-hidden="true"
              />
              <input
                ref={desktopInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search watches, wallets, eyewear, perfumes..."
                className="w-full bg-transparent border-0 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:ring-0 focus:outline-none"
              />
              {searchQuery.trim() && (
                <button
                  type="submit"
                  className="font-label text-label-md uppercase text-on-surface hover:text-accent whitespace-nowrap shrink-0 cursor-pointer px-gutter-sm py-gutter-xs"
                >
                  Search
                </button>
              )}
              <button
                type="button"
                onClick={() => setDesktopSearchOpen(false)}
                aria-label="Close search"
                className="inline-flex items-center justify-center w-8 h-8 text-on-surface-variant hover:text-on-surface cursor-pointer shrink-0"
              >
                <X className="w-[18px] h-[18px]" strokeWidth={1.7} aria-hidden="true" />
              </button>
            </form>

            {quickMatches.length > 0 && (
              <div className="mt-gutter-md pt-gutter-sm border-t border-outline grid grid-cols-4 gap-gutter-md">
                {quickMatches.map((product) => (
                  <Link
                    key={product.slug}
                    to={`/product/${product.slug}`}
                    className="flex flex-col gap-gutter-xs p-gutter-sm border border-outline bg-surface hover:border-accent transition-colors duration-state-change"
                  >
                    <span className="font-label text-label-sm uppercase text-on-surface-variant">
                      {product.categoryLabel}
                    </span>
                    <span className="font-headline text-title-md text-on-surface truncate">
                      {product.name}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Compact Mobile Header (< lg) */}
      <div className="flex lg:hidden px-gutter-md h-14 items-center justify-between gap-gutter-sm">
        {isMobileProductDetail ? (
          <>
            <button
              type="button"
              onClick={handleMobileBack}
              aria-label="Back"
              className="inline-flex items-center justify-center w-10 h-10 -ml-1 text-on-surface cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" strokeWidth={1.7} aria-hidden="true" />
            </button>
            <Link
              to="/"
              className="font-headline text-headline-sm text-on-surface tracking-tight whitespace-nowrap"
            >
              MIRACLE STORE
            </Link>
            <Link
              to="/contact"
              aria-label="Contact"
              className="inline-flex items-center justify-center w-10 h-10 -mr-1 text-on-surface"
            >
              <MessageSquare className="w-[19px] h-[19px]" strokeWidth={1.7} aria-hidden="true" />
            </Link>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className="inline-flex items-center justify-center w-10 h-10 -ml-1 text-on-surface cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" strokeWidth={1.7} aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" strokeWidth={1.7} aria-hidden="true" />
              )}
            </button>
            <Link
              to="/"
              className="font-headline text-headline-sm text-on-surface tracking-tight whitespace-nowrap"
            >
              MIRACLE STORE
            </Link>
            <div className="flex items-center gap-gutter-xs">
              <button
                type="button"
                onClick={onToggleMobileSearch}
                aria-label="Search"
                aria-expanded={mobileSearchOpen}
                className="inline-flex items-center justify-center w-10 h-10 -mr-1 text-on-surface cursor-pointer"
              >
                <Search className="w-[19px] h-[19px]" strokeWidth={1.7} aria-hidden="true" />
              </button>
            </div>
          </>
        )}
      </div>

      {/* Mobile Navigation Drawer */}
      {!isMobileProductDetail && mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-outline bg-surface-container px-gutter-md py-gutter-md flex flex-col gap-gutter-sm"
        >
          {[
            { label: 'Home', to: '/' },
            { label: 'Shop All', to: '/shop' },
            { label: 'Watches', to: '/watches' },
            { label: 'Wallets', to: '/shop?category=wallets' },
            { label: 'Eyewear', to: '/shop?category=eyewear' },
            { label: 'Perfumes', to: '/shop?category=perfumes' },
            { label: 'Beauty & Care', to: '/shop?category=beauty' },
            { label: 'About Us', to: '/about' },
            { label: 'Contact & WhatsApp', to: '/contact' },
          ].map((link, idx, arr) => {
            const isLast = idx === arr.length - 1;
            const currentFull = `${location.pathname}${location.search}`;
            const isCurrent =
              link.to === '/' ? location.pathname === '/' : currentFull === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`font-label text-label-md uppercase py-gutter-xs ${
                  isCurrent ? 'text-on-surface font-semibold' : 'text-on-surface-variant'
                } ${isLast ? '' : 'border-b border-outline'}`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
