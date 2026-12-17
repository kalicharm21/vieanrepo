import { useEffect } from 'react';
import { RouterProvider, useRouter } from './lib/router';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ShopCataloguePage } from './pages/ShopCataloguePage';
import { CategoryWatchesPage } from './pages/CategoryWatchesPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { DEFAULT_PRODUCT_SLUG, getProductBySlug } from './data/catalogue';

function StorefrontRoutes() {
  const { location } = useRouter();
  const { pathname } = location;

  useEffect(() => {
    if (pathname === '/') {
      document.title = 'Miracle Store — Everyday Essentials. Elevated.';
    } else if (pathname === '/shop') {
      document.title = 'Shop Catalogue — Miracle Store';
    } else if (pathname === '/watches') {
      document.title = 'Watches Collection — Miracle Store';
    } else if (pathname.startsWith('/product')) {
      const slug = pathname.split('/')[2] || DEFAULT_PRODUCT_SLUG;
      const product = getProductBySlug(slug);
      document.title = product ? `${product.name} — Miracle Store` : 'Product — Miracle Store';
    } else if (pathname === '/about') {
      document.title = 'About Us — Miracle Store';
    } else if (pathname === '/contact') {
      document.title = 'Contact Us — Miracle Store';
    } else {
      document.title = 'Miracle Store — Everyday Essentials. Elevated.';
    }
  }, [pathname]);

  let page = <HomePage />;

  if (pathname === '/shop') {
    page = <ShopCataloguePage />;
  } else if (pathname === '/watches') {
    page = <CategoryWatchesPage />;
  } else if (pathname === '/product') {
    page = <ProductDetailPage slug={DEFAULT_PRODUCT_SLUG} />;
  } else if (pathname.startsWith('/product/')) {
    const slug = decodeURIComponent(pathname.slice('/product/'.length).split('/')[0]);
    page = <ProductDetailPage slug={slug} />;
  } else if (pathname === '/about') {
    page = <AboutPage />;
  } else if (pathname === '/contact') {
    page = <ContactPage />;
  }

  return <Layout>{page}</Layout>;
}

export default function App() {
  return (
    <RouterProvider>
      <StorefrontRoutes />
    </RouterProvider>
  );
}
