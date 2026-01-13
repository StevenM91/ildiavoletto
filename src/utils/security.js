/**
 * Security utilities for URL validation and sanitization
 * Protection against XSS attacks
 */

/**
 * Check if a URL is safe (not javascript:, data:, etc.)
 * @param {string} url - URL to validate
 * @returns {boolean} - True if URL is safe
 */
export function isSafeUrl(url) {
  if (!url || typeof url !== 'string') return false;
  
  const trimmedUrl = url.trim().toLowerCase();
  
  // Block dangerous protocols
  const dangerousProtocols = ['javascript:', 'data:', 'vbscript:', 'file:', 'about:'];
  if (dangerousProtocols.some(protocol => trimmedUrl.startsWith(protocol))) {
    return false;
  }
  
  return true;
}

/**
 * Sanitize URL for safe usage
 * @param {string} url - URL to sanitize
 * @returns {string} - Sanitized URL or '#' if unsafe
 */
export function sanitizeUrl(url) {
  if (!isSafeUrl(url)) {
    console.warn('Unsafe URL blocked:', url);
    return '#';
  }
  return url;
}

/**
 * Check if URL is external (not same origin)
 * @param {string} url - URL to check
 * @returns {boolean} - True if external
 */
export function isExternalUrl(url) {
  if (!url || typeof url !== 'string') return false;
  
  try {
    // Internal links start with / or #
    if (url.startsWith('/') || url.startsWith('#')) return false;
    
    // Check if it's a full URL
    if (url.startsWith('http://') || url.startsWith('https://')) {
      const urlObj = new URL(url);
      return urlObj.hostname !== window.location.hostname;
    }
    
    // Protocol-relative or other formats
    return url.includes('://') || url.startsWith('//');
  } catch {
    return false;
  }
}

/**
 * Get security attributes for a link
 * @param {string} href - Link href
 * @param {object} options - Additional options
 * @returns {object} - Security attributes (rel, target, etc.)
 */
export function getSecureLinkProps(href, options = {}) {
  const { forceExternal = false, customRel = '' } = options;
  const isExternal = forceExternal || isExternalUrl(href);
  
  const props = {};
  
  if (isExternal) {
    props.target = '_blank';
    props.rel = customRel || 'noopener noreferrer';
  }
  
  // Add security attributes for all external links
  if (href && (href.startsWith('http') || href.startsWith('//'))) {
    if (!props.rel) {
      props.rel = 'noopener noreferrer';
    }
  }
  
  return props;
}

/**
 * Validate email address format
 * @param {string} email - Email to validate
 * @returns {boolean} - True if valid
 */
export function isValidEmail(email) {
  if (!email || typeof email !== 'string') return false;
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Sanitize mailto link
 * @param {string} email - Email address
 * @returns {string} - Safe mailto link or '#'
 */
export function sanitizeMailto(email) {
  if (!isValidEmail(email)) {
    console.warn('Invalid email blocked:', email);
    return '#';
  }
  return `mailto:${email}`;
}

/**
 * Validate phone number format
 * @param {string} phone - Phone number
 * @returns {boolean} - True if valid
 */
export function isValidPhone(phone) {
  if (!phone || typeof phone !== 'string') return false;
  
  // Allow + digits spaces and dashes
  const phoneRegex = /^[\d\s\-+()]+$/;
  return phoneRegex.test(phone);
}

/**
 * Sanitize tel link
 * @param {string} phone - Phone number
 * @returns {string} - Safe tel link or '#'
 */
export function sanitizeTel(phone) {
  if (!isValidPhone(phone)) {
    console.warn('Invalid phone number blocked:', phone);
    return '#';
  }
  return `tel:${phone}`;
}
