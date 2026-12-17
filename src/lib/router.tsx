import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

interface RouterLocation {
  pathname: string;
  search: string;
  params: URLSearchParams;
}

interface RouterContextValue {
  location: RouterLocation;
  navigate: (to: string, options?: { replace?: boolean; preserveScroll?: boolean }) => void;
  goBack: (fallback?: string) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

function readLocation(): RouterLocation {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  const search = window.location.search || '';
  return {
    pathname,
    search,
    params: new URLSearchParams(search),
  };
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [location, setLocation] = useState<RouterLocation>(readLocation);
  const [historyDepth, setHistoryDepth] = useState(0);

  useEffect(() => {
    const handlePopState = () => {
      setLocation(readLocation());
      setHistoryDepth((d) => Math.max(0, d - 1));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback(
    (to: string, options?: { replace?: boolean; preserveScroll?: boolean }) => {
      const url = new URL(to, window.location.origin);
      const nextPath = url.pathname.replace(/\/+$/, '') || '/';
      const nextSearch = url.search || '';
      const nextHref = `${nextPath}${nextSearch}`;
      const currentHref = `${(window.location.pathname.replace(/\/+$/, '') || '/')}${window.location.search || ''}`;

      if (nextHref !== currentHref) {
        if (options?.replace) {
          window.history.replaceState({}, '', nextHref);
        } else {
          window.history.pushState({}, '', nextHref);
          setHistoryDepth((d) => d + 1);
        }
        setLocation(readLocation());
      }

      if (!options?.preserveScroll) {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    },
    []
  );

  const goBack = useCallback(
    (fallback = '/') => {
      if (historyDepth > 0) {
        window.history.back();
      } else {
        navigate(fallback);
      }
    },
    [historyDepth, navigate]
  );

  const value = useMemo(
    () => ({ location, navigate, goBack }),
    [location, navigate, goBack]
  );

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used within a RouterProvider');
  }
  return ctx;
}

interface LinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: string;
  replace?: boolean;
  preserveScroll?: boolean;
}

export function Link({ to, replace, preserveScroll, onClick, target, ...rest }: LinkProps) {
  const { navigate } = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.altKey ||
      e.ctrlKey ||
      e.shiftKey ||
      target === '_blank'
    ) {
      return;
    }
    e.preventDefault();
    navigate(to, { replace, preserveScroll });
  };

  return <a href={to} target={target} onClick={handleClick} {...rest} />;
}
