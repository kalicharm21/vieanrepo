import { Home, LayoutGrid, MessageSquare, Watch } from 'lucide-react';
import { Link, useRouter } from '../lib/router';
import { DEFAULT_PRODUCT_SLUG } from '../data/catalogue';

export function MobileBottomNav() {
  const { location } = useRouter();
  const { pathname } = location;

  const isHome = pathname === '/';
  const isShop = pathname === '/shop' || pathname === '/watches';
  const isItem = pathname.startsWith('/product');
  const isContact = pathname === '/contact';

  const tabs = [
    { label: 'Home', to: '/', icon: Home, active: isHome },
    { label: 'Shop', to: '/shop', icon: LayoutGrid, active: isShop },
    { label: 'Item', to: `/product/${DEFAULT_PRODUCT_SLUG}`, icon: Watch, active: isItem },
    { label: 'Enquire', to: '/contact', icon: MessageSquare, active: isContact },
  ];

  return (
    <nav
      aria-label="Bottom navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-surface-container border-t border-outline h-16 grid grid-cols-4 items-center"
    >
      {tabs.map((tab) => {
        const Icon = tab.icon;
        return (
          <Link
            key={tab.label}
            to={tab.to}
            aria-current={tab.active ? 'page' : undefined}
            className={`flex flex-col items-center justify-center gap-gutter-xs h-full transition-colors duration-state-change ${
              tab.active ? 'text-on-surface' : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <Icon className="w-[19px] h-[19px]" strokeWidth={tab.active ? 2 : 1.6} aria-hidden="true" />
            <span className="font-label text-label-sm uppercase">{tab.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
