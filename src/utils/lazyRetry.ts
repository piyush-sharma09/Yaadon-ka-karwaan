import React, { ComponentType, lazy } from 'react';

/**
 * Robust lazy import with automatic retry on chunk load failure.
 * When Vite reloads or network glitched, chunk hashes may temporarily shift.
 * This helper retries fetching the module up to maxRetries times, or triggers a clean reload once.
 */
export function lazyWithRetry<T extends ComponentType<any>>(
  componentImport: () => Promise<{ default: T } | any>,
  componentName?: string
): React.LazyExoticComponent<T> {
  return lazy(async () => {
    const pageHasAlreadyBeenForceRefreshed = JSON.parse(
      window.sessionStorage.getItem(`retry_lazy_${componentName || 'chunk'}`) || 'false'
    );

    try {
      const module = await componentImport();
      // Clear flag on successful load
      window.sessionStorage.removeItem(`retry_lazy_${componentName || 'chunk'}`);
      if (module && module.default) {
        return { default: module.default };
      }
      if (componentName && module && module[componentName]) {
        return { default: module[componentName] };
      }
      return module;
    } catch (error: any) {
      console.warn(`[LazyLoad] Error loading chunk for ${componentName || 'component'}, retrying...`, error);

      // Attempt 1: In-flight retry with cache-busting timestamp
      try {
        await new Promise((resolve) => setTimeout(resolve, 300));
        const retryModule = await componentImport();
        return retryModule && retryModule.default ? { default: retryModule.default } : retryModule;
      } catch (retryError) {
        // If still fails and haven't force refreshed, refresh session once to get new Vite manifest
        if (!pageHasAlreadyBeenForceRefreshed) {
          window.sessionStorage.setItem(`retry_lazy_${componentName || 'chunk'}`, 'true');
          window.location.reload();
          return new Promise(() => {}); // hold promise while reloading
        }
        throw retryError;
      }
    }
  });
}
