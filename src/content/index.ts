import { isJRLine } from '../logic/lineChecker';
import { calculateDiscountFare } from '../logic/fareCalculator';

import '../main.css'; // Tailwind CSS

const ROUTE_SELECTOR = '.routeDetail';
const TRANSPORT_SELECTOR = '.transport';
const FARE_SELECTOR = '.fareSection .fare';
const PROCESSED_CLASS = 'jre-discount-processed';
const TAG_SELECTOR = '.jre-discount-tag';

/**
 * Parses the fare text to a number.
 * Example: "5,000円" -> 5000
 * @param text Fare text
 * @returns Parsed price or null if invalid
 */
const parsePrice = (text: string): number | null => {
  const match = text.match(/([0-9,]+)/);
  if (!match) return null;
  return parseInt(match[1].replace(/,/g, ''), 10);
};

const getFareType = (fareElement: Element): 'ticket' | 'express' => {
  const section = fareElement.closest('.fareSection');

  if (section && section.classList.contains('express')) {
    return 'express';
  }

  return 'ticket'; // Default to ticket (base fare)
};


// Format price function
const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('ja-JP', { style: 'currency', currency: 'JPY' }).format(price);
};

// Create Discount Badge Element
const createDiscountBadge = (type: 'ticket' | 'express', price: number): HTMLElement => {
  const span = document.createElement('span');
  span.textContent = formatPrice(price);

  if (type === 'ticket') {
    span.classList.add('jre-ticket-discount');
  } else {
    span.classList.add('jre-express-discount'); 
  }

  return span;
};

const processRoute = (routeElement: Element) => {
  if (routeElement.classList.contains(PROCESSED_CLASS)) {
    return;
  } else {
    routeElement.classList.add(PROCESSED_CLASS);
  }

  // Check if it's a JR line
  const transportElements = routeElement.querySelectorAll(TRANSPORT_SELECTOR);
  let isTargetLine = false;
  transportElements.forEach((el) => {
    if (el.textContent && isJRLine(el.textContent)) {
      isTargetLine = true;
    }
  });

  if (!isTargetLine) return;

  // Find all fare elements (Base fare and Express ticket)
  const fareElements = routeElement.querySelectorAll(FARE_SELECTOR);
  
  fareElements.forEach((fareElement) => {
    if (!fareElement.textContent) return;

    // Check if tag already exists in this fare element to prevent duplication
    if (fareElement.querySelector(TAG_SELECTOR)) return;

    const price = parsePrice(fareElement.textContent);
    if (price === null) return;

    const discountPrice = calculateDiscountFare(price);
    const fareType = getFareType(fareElement);

    // Create and append badge directly
    const badge = createDiscountBadge(fareType, discountPrice);
    fareElement.appendChild(badge);
  });
};

const scanRoutes = () => {
  const routes = document.querySelectorAll(ROUTE_SELECTOR);
  routes.forEach(processRoute);
};

// Observe DOM changes
const observer = new MutationObserver((mutations) => {
  // Optimization: only scan if nodes were added
  let shouldScan = false;
  for (const mutation of mutations) {
    if (mutation.addedNodes.length > 0) {
      shouldScan = true;
      break;
    }
  }
  if (shouldScan) {
    scanRoutes();
  }
});

observer.observe(document.body, { childList: true, subtree: true });

// Initial scan
scanRoutes();
