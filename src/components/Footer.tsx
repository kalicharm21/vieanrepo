import { ArrowRight } from 'lucide-react';
import { Link } from '../lib/router';
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../data/catalogue';

interface FooterProps {
  bottomPadding?: 'nav' | 'cta' | 'none';
}

export function Footer({ bottomPadding = 'nav' }: FooterProps) {
  const padClass =
    bottomPadding === 'cta'
      ? 'pb-20 lg:pb-0'
      : bottomPadding === 'nav'
      ? 'pb-16 lg:pb-0'
      : '';

  return (
    <footer className={`bg-surface-container-low border-t border-outline ${padClass}`}>
      <div className="max-w-[1320px] mx-auto px-page-margin py-section-sm grid grid-cols-1 md:grid-cols-4 gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm">
          <span className="font-headline text-headline-sm text-on-surface">MIRACLE STORE</span>
          <p className="font-body text-body-sm text-on-surface-variant text-pretty">
            Modern lifestyle essentials and accessories curated with quiet restraint.
          </p>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md uppercase text-on-surface">Categories</span>
          <ul className="flex flex-col gap-gutter-xs">
            <li>
              <Link
                to="/watches"
                className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
              >
                Watches
              </Link>
            </li>
            <li>
              <Link
                to="/shop?category=wallets"
                className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
              >
                Wallets
              </Link>
            </li>
            <li>
              <Link
                to="/shop?category=eyewear"
                className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
              >
                Eyewear
              </Link>
            </li>
            <li>
              <Link
                to="/shop?category=perfumes"
                className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
              >
                Perfumes
              </Link>
            </li>
            <li>
              <Link
                to="/shop?category=beauty"
                className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
              >
                Beauty &amp; Personal Care
              </Link>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md uppercase text-on-surface">Information</span>
          <ul className="flex flex-col gap-gutter-xs">
            <li>
              <Link
                to="/shop"
                className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
              >
                Shop All
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
              >
                About Miracle Store
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
              >
                Contact &amp; FAQ
              </Link>
            </li>
            <li>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
              >
                Instagram ({INSTAGRAM_HANDLE})
              </a>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md uppercase text-on-surface">Enquiries</span>
          <p className="font-body text-body-sm text-on-surface-variant">
            WhatsApp &amp; direct contact details will be linked here.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-gutter-xs font-label text-label-md uppercase text-on-surface border-b border-primary self-start pb-1 hover:text-accent hover:border-accent transition-colors duration-state-change"
          >
            <span>Message Us</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.8} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="border-t border-outline py-gutter-md">
        <div className="max-w-[1320px] mx-auto px-page-margin flex flex-col sm:flex-row items-center justify-between gap-gutter-sm text-center sm:text-left">
          <span className="font-body text-body-sm text-on-surface-variant">
            Miracle Store — Proposed Digital Storefront
          </span>
          <span className="font-body text-body-sm text-on-surface-variant">
            Sample catalogue content shown for preview
          </span>
        </div>
      </div>
    </footer>
  );
}
