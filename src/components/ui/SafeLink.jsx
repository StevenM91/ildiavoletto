/**
 * SafeLink component - Secure link wrapper with XSS protection
 * Automatically adds security attributes to external links
 */

import { sanitizeUrl, isExternalUrl } from '@/utils/security';

export default function SafeLink({ 
  href, 
  children, 
  className = '',
  target,
  rel,
  download,
  ...props 
}) {
  // Sanitize URL
  const safeHref = sanitizeUrl(href);
  
  // Check if external
  const isExternal = isExternalUrl(href);
  
  // Build security attributes
  const securityProps = {
    href: safeHref,
    className,
    ...props,
  };
  
  // Add target and rel for external links
  if (isExternal || target === '_blank') {
    securityProps.target = '_blank';
    securityProps.rel = rel || 'noopener noreferrer';
  }
  
  // Add download attribute if provided
  if (download !== undefined) {
    securityProps.download = download;
  }
  
  return <a {...securityProps}>{children}</a>;
}
