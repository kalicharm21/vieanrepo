import React, { useEffect, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import { Header } from './Header';
import { Footer } from './Footer';
import { MobileBottomNav } from './MobileBottomNav';
import { useRouter } from '../lib/router';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { location, navigate } = useRouter();
  const isHome = location.pathname === '/';
  const isProductDetail = location.pathname.startsWith('/product');

  // On Mobile Home, show the search bar beneath the header by default (matching 7a),
  // rendered outside the sticky header so scrolling keeps sticky height compact.
  const [mobileSearchOpen, setMobileSearchOpen] = useState(isHome);
  const [mobileQuery, setMobileQuery] = useState('');
  const mobileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMobileSearchOpen(isHome);
    setMobileQuery('');
  }, [isHome, location.pathname]);

  const handleToggleMobileSearch = () => {
    if (location.pathname === '/shop') {
      const el = document.getElementById('catalogue-search') as HTMLInputElement | null;
      if (el) {
        el.focus();
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
    }
    setMobileSearchOpen((prev) => {
      const next = !prev;
      if (next) {
        requestAnimationFrame(() => mobileInputRef.current?.focus());
      }
      return next;
    });
  };

  const handleMobileSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = mobileQuery.trim();
    if (q) {
      navigate(`/shop?q=${encodeURIComponent(q)}`);
    } else {
      navigate('/shop');
    }
  };

  return (
    <div className="bg-surface text-on-surface font-body min-h-screen flex flex-col">
      <Header
        isMobileProductDetail={isProductDetail}
        mobileSearchOpen={mobileSearchOpen}
        onToggleMobileSearch={handleToggleMobileSearch}
      />

      {!isProductDetail && mobileSearchOpen && (
        <div className="lg:hidden px-gutter-md pb-gutter-sm border-b border-outline pt-gutter-sm bg-surface-container-low">
          <form onSubmit={handleMobileSearchSubmit} className="relative flex items-center">
            <Search
              aria-hidden="true"
              className="w-4 h-4 text-on-surface-variant absolute left-gutter-sm pointer-events-none"
              strokeWidth={1.7}
            />
            <input
              ref={mobileInputRef}
              type="search"
              value={mobileQuery}
              onChange={(e) => setMobileQuery(e.target.value)}
              placeholder="Search watches, wallets, perfumes..."
              className="w-full bg-surface-container border border-outline-variant rounded-sm pl-9 pr-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-0 focus:outline-none"
            />
          </form>
        </div>
      )}

      <main className="flex-1">{children}</main>

      <Footer bottomPadding={isProductDetail ? 'cta' : 'nav'} />

      {!isProductDetail && <MobileBottomNav />}
    </div>
  );
}
