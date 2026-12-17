import { useEffect, useRef, useState } from 'react';
import { Check, CheckCircle2, Copy, Info, MessageSquare } from 'lucide-react';
import { Link } from '../lib/router';
import { PendingPhotoFrame, SmartImage } from '../components/SmartImage';
import { copyToClipboard } from '../lib/clipboard';
import {
  buildWhatsAppEnquiryMessage,
  CATEGORY_BY_SLUG,
  DEFAULT_PRODUCT_SLUG,
  getProductBySlug,
  getRelatedProducts,
} from '../data/catalogue';

interface ProductDetailPageProps {
  slug?: string;
}

export function ProductDetailPage({ slug }: ProductDetailPageProps) {
  const product = getProductBySlug(slug || DEFAULT_PRODUCT_SLUG);
  const resolvedProduct = product ?? getProductBySlug(DEFAULT_PRODUCT_SLUG)!;

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(resolvedProduct.variants[0] || '');
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const mobileConfirmRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setActiveImageIdx(0);
    setSelectedVariant(resolvedProduct.variants[0] || '');
    setEnquiryOpen(false);
    setCopied(false);
  }, [resolvedProduct.slug]);

  if (!product && slug) {
    return (
      <section className="py-section">
        <div className="max-w-xl mx-auto px-gutter-md bg-surface-container border border-outline p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
          <h1 className="font-headline text-headline-md text-on-surface">Product Not Found</h1>
          <p className="font-body text-body-md text-on-surface-variant">
            The piece you are looking for is not currently listed in the sample catalogue.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center justify-center bg-primary text-on-primary px-gutter-lg py-gutter-sm rounded-sm font-label text-label-md uppercase hover:bg-on-surface-variant transition-colors duration-state-change"
          >
            Browse All Collections
          </Link>
        </div>
      </section>
    );
  }

  const categoryInfo = CATEGORY_BY_SLUG[resolvedProduct.category];
  const relatedProducts = getRelatedProducts(resolvedProduct.slug, 3);
  const activeGalleryItem = resolvedProduct.gallery[activeImageIdx] || resolvedProduct.gallery[0];
  const enquiryMessage = buildWhatsAppEnquiryMessage(resolvedProduct.name, selectedVariant);
  const contactPrefillUrl = `/contact?category=${encodeURIComponent(
    categoryInfo.contactOption
  )}&item=${encodeURIComponent(resolvedProduct.name)}&variant=${encodeURIComponent(
    selectedVariant
  )}`;

  const handleCopy = async () => {
    const ok = await copyToClipboard(enquiryMessage);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleMobileEnquire = () => {
    setEnquiryOpen(true);
    requestAnimationFrame(() => {
      mobileConfirmRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  };

  return (
    <>
      {/* Desktop Breadcrumb (matches 4._Product_Detail.html) */}
      <div className="hidden lg:block border-b border-outline bg-surface-container-low py-gutter-md">
        <div className="max-w-[1320px] mx-auto px-page-margin">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-gutter-xs font-label text-label-sm uppercase text-on-surface-variant"
          >
            <Link to="/" className="hover:text-on-surface transition-colors duration-state-change">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              to={categoryInfo.href}
              className="hover:text-on-surface transition-colors duration-state-change"
            >
              {resolvedProduct.categoryLabel}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-on-surface">{resolvedProduct.name}</span>
          </nav>
        </div>
      </div>

      {/* Desktop Product Detail Grid (matches 4._Product_Detail.html) */}
      <section className="hidden lg:block py-section border-b border-outline">
        <div className="max-w-[1320px] mx-auto px-page-margin grid grid-cols-12 gap-gutter-xl items-start">
          {/* Left: Product Image Gallery */}
          <div className="col-span-7 flex flex-col gap-gutter-md">
            <div className="aspect-[4/5] w-full overflow-hidden border border-outline bg-surface-container">
              {activeGalleryItem ? (
                <SmartImage asset={activeGalleryItem.asset} alt={resolvedProduct.name} />
              ) : (
                <PendingPhotoFrame
                  label={resolvedProduct.pendingImageLabel}
                  icon={resolvedProduct.pendingImageIcon}
                />
              )}
            </div>

            {resolvedProduct.gallery.length > 0 && (
              <div className="grid grid-cols-3 gap-gutter-md">
                {resolvedProduct.gallery.map((item, idx) => {
                  const isSelected = idx === activeImageIdx;
                  return (
                    <button
                      key={`${item.asset}-${idx}`}
                      type="button"
                      aria-label={`View ${item.alt}`}
                      aria-pressed={isSelected}
                      onClick={() => setActiveImageIdx(idx)}
                      className={`aspect-square overflow-hidden border bg-surface-container cursor-pointer transition-colors duration-state-change ${
                        isSelected
                          ? 'border-primary'
                          : 'border-outline hover:border-primary'
                      }`}
                    >
                      <SmartImage asset={item.asset} alt={item.alt} />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Product Information & WhatsApp Enquiry */}
          <div className="col-span-5 sticky top-28 flex flex-col gap-gutter-lg bg-surface-container border border-outline p-gutter-xl">
            <div className="flex flex-col gap-gutter-xs pb-gutter-md border-b border-outline">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-md uppercase text-on-surface-variant">
                  {resolvedProduct.categoryLabel}
                </span>
                <span
                  role="status"
                  className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-xs bg-surface-container-low border border-outline text-on-surface-variant"
                >
                  <span className="font-label text-label-sm uppercase">
                    {resolvedProduct.badgeLabel}
                  </span>
                </span>
              </div>
              <h1 className="font-headline text-display-md text-on-surface text-balance">
                {resolvedProduct.name}
              </h1>
              <p className="font-body text-title-md text-on-surface-variant pt-gutter-xs">
                {resolvedProduct.priceNote}
              </p>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <h2 className="font-label text-label-md uppercase text-on-surface">Description</h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {resolvedProduct.description}
              </p>
            </div>

            {/* Variants */}
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md uppercase text-on-surface">
                Available Variants (Sample)
              </span>
              <div className="flex flex-wrap items-center gap-gutter-sm">
                {resolvedProduct.variants.map((variant) => {
                  const isActive = variant === selectedVariant;
                  return (
                    <button
                      key={variant}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => {
                        setSelectedVariant(variant);
                        setCopied(false);
                      }}
                      className={`min-h-[36px] px-gutter-md py-gutter-xs rounded-sm border font-label text-label-sm uppercase whitespace-nowrap transition-colors duration-state-change cursor-pointer ${
                        isActive
                          ? 'border-primary bg-primary text-on-primary'
                          : 'border-outline-variant bg-surface-container text-on-surface hover:border-primary'
                      }`}
                    >
                      {variant}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Availability Information */}
            <div className="bg-surface-container-low border border-outline p-gutter-md flex items-start gap-gutter-sm">
              <Info
                className="w-[18px] h-[18px] text-accent shrink-0 mt-0.5"
                strokeWidth={1.7}
                aria-hidden="true"
              />
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md uppercase text-on-surface">
                  Availability
                </span>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Current stock and pricing are confirmed directly via WhatsApp before order
                  confirmation.
                </p>
              </div>
            </div>

            {/* WhatsApp Enquiry CTA */}
            <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
              <button
                type="button"
                onClick={() => setEnquiryOpen(true)}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary px-gutter-lg py-gutter-md rounded-sm border border-primary hover:bg-on-surface-variant hover:border-on-surface-variant transition-colors duration-state-change cursor-pointer"
              >
                <MessageSquare className="w-[18px] h-[18px]" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-label text-label-lg uppercase">Enquire on WhatsApp</span>
              </button>

              {enquiryOpen && (
                <div
                  role="status"
                  className="bg-surface-container-low border border-success p-gutter-md flex flex-col gap-gutter-sm"
                >
                  <div className="flex items-start gap-gutter-sm">
                    <CheckCircle2
                      className="w-[18px] h-[18px] text-success shrink-0 mt-0.5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <p className="font-body text-body-sm text-on-surface">
                      Enquiry ready for <strong className="font-medium">{resolvedProduct.name}</strong>
                      {selectedVariant ? ` (${selectedVariant})` : ''}. When live WhatsApp
                      integration is connected, this opens a pre-filled chat with the selected item
                      and variant.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-gutter-sm pl-6">
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs bg-surface-container border border-outline-variant rounded-xs font-label text-label-sm uppercase text-on-surface hover:border-primary transition-colors duration-state-change cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-success" strokeWidth={2} aria-hidden="true" />
                          <span>Message Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" strokeWidth={1.7} aria-hidden="true" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>
                    <Link
                      to={contactPrefillUrl}
                      className="font-label text-label-sm uppercase text-on-surface underline underline-offset-4 hover:text-accent transition-colors duration-state-change"
                    >
                      Send via Enquiry Form
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Product Detail (matches 7b._Mobile_Experience___Product_Detail.html) */}
      <div className="lg:hidden">
        <section className="bg-surface-container border-b border-outline">
          <div className="aspect-[4/5] w-full overflow-hidden bg-surface-container-low">
            {activeGalleryItem ? (
              <SmartImage asset={activeGalleryItem.asset} alt={resolvedProduct.name} />
            ) : (
              <PendingPhotoFrame
                label={resolvedProduct.pendingImageLabel}
                icon={resolvedProduct.pendingImageIcon}
              />
            )}
          </div>
          {resolvedProduct.gallery.length > 0 && (
            <div className="px-gutter-md py-gutter-sm grid grid-cols-3 gap-gutter-sm">
              {resolvedProduct.gallery.map((item, idx) => {
                const isSelected = idx === activeImageIdx;
                return (
                  <button
                    key={`${item.asset}-${idx}`}
                    type="button"
                    aria-label={`View ${item.alt}`}
                    aria-pressed={isSelected}
                    onClick={() => setActiveImageIdx(idx)}
                    className={`aspect-square overflow-hidden border bg-surface-container-low cursor-pointer ${
                      isSelected ? 'border-primary' : 'border-outline'
                    }`}
                  >
                    <SmartImage asset={item.asset} alt={item.alt} />
                  </button>
                );
              })}
            </div>
          )}
        </section>

        <section className="px-gutter-md py-gutter-lg flex flex-col gap-gutter-lg border-b border-outline">
          <div className="flex flex-col gap-gutter-xs pb-gutter-md border-b border-outline">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-sm uppercase text-on-surface-variant">
                {resolvedProduct.categoryLabel} • Sample Item
              </span>
              <span className="px-gutter-sm py-gutter-xs rounded-xs bg-surface-container-low border border-outline font-label text-label-sm uppercase text-on-surface-variant">
                {resolvedProduct.shortStatusLabel}
              </span>
            </div>
            <h1 className="font-headline text-display-md-mobile text-on-surface text-balance">
              {resolvedProduct.name}
            </h1>
            <p className="font-body text-title-md text-on-surface-variant">
              {resolvedProduct.priceNote}
            </p>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-label text-label-md uppercase text-on-surface">About This Piece</h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {resolvedProduct.mobileDescription}
            </p>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md uppercase text-on-surface">
              Select Variant (Sample)
            </span>
            <div className="flex flex-wrap gap-gutter-sm">
              {resolvedProduct.variants.map((variant) => {
                const isActive = variant === selectedVariant;
                return (
                  <button
                    key={variant}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => {
                      setSelectedVariant(variant);
                      setCopied(false);
                    }}
                    className={`min-h-[42px] px-gutter-md py-gutter-sm rounded-sm border font-label text-label-sm uppercase cursor-pointer transition-colors duration-state-change ${
                      isActive
                        ? 'border-primary bg-primary text-on-primary'
                        : 'border-outline-variant bg-surface-container text-on-surface hover:border-primary'
                    }`}
                  >
                    {variant}
                  </button>
                );
              })}
            </div>
          </div>

          {enquiryOpen && (
            <div
              ref={mobileConfirmRef}
              role="status"
              className="bg-surface-container border border-success p-gutter-md flex flex-col gap-gutter-sm"
            >
              <div className="flex items-start gap-gutter-sm">
                <CheckCircle2
                  className="w-[18px] h-[18px] text-success shrink-0 mt-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <p className="font-body text-body-sm text-on-surface">
                  WhatsApp enquiry ready for {resolvedProduct.name}
                  {selectedVariant ? ` (${selectedVariant})` : ''}.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-gutter-sm pl-6">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-gutter-xs min-h-[34px] px-gutter-sm py-gutter-xs bg-surface-container-low border border-outline-variant rounded-xs font-label text-label-sm uppercase text-on-surface cursor-pointer"
                >
                  {copied ? 'Copied' : 'Copy Message'}
                </button>
                <Link
                  to={contactPrefillUrl}
                  className="font-label text-label-sm uppercase text-on-surface underline underline-offset-4"
                >
                  Open Enquiry Form
                </Link>
              </div>
            </div>
          )}
        </section>

        {/* Sticky WhatsApp Enquiry CTA (matches 7b) */}
        <div className="fixed bottom-0 inset-x-0 z-30 bg-surface-container border-t border-outline px-gutter-md py-gutter-sm">
          <button
            type="button"
            onClick={handleMobileEnquire}
            className="w-full min-h-[48px] inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary px-gutter-lg py-gutter-md rounded-sm font-label text-label-lg uppercase cursor-pointer hover:bg-on-surface-variant transition-colors duration-state-change"
          >
            <MessageSquare className="w-[18px] h-[18px]" strokeWidth={1.75} aria-hidden="true" />
            <span>Enquire on WhatsApp</span>
          </button>
        </div>
      </div>

      {/* Related Products */}
      <section className="py-section-sm lg:py-section bg-surface-container-low">
        <div className="max-w-[1320px] mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-lg lg:gap-gutter-xl">
          <div className="flex items-end justify-between gap-gutter-md">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              You May Also Like
            </h2>
            <Link
              to="/shop"
              className="font-label text-label-md uppercase text-on-surface hover:text-accent transition-colors duration-state-change whitespace-nowrap"
            >
              View All
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md lg:gap-gutter-lg items-stretch">
            {relatedProducts.map((item) => (
              <article
                key={item.slug}
                className="bg-surface-container border border-outline flex flex-col h-full"
              >
                <Link
                  to={`/product/${item.slug}`}
                  className="group aspect-[4/5] w-full overflow-hidden bg-surface-container-low block"
                >
                  {item.image && (
                    <SmartImage
                      asset={item.image}
                      alt={item.imageAlt}
                      loading="lazy"
                      className="group-hover:scale-105 transition-transform duration-image-hover ease-image-hover"
                    />
                  )}
                </Link>
                <div className="p-gutter-md flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm uppercase text-on-surface-variant">
                    {item.categoryLabel} • {item.shortStatusLabel}
                  </span>
                  <h3 className="font-headline text-headline-sm text-on-surface">
                    <Link
                      to={`/product/${item.slug}`}
                      className="hover:text-accent transition-colors duration-state-change"
                    >
                      {item.name}
                    </Link>
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant">{item.priceNote}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
