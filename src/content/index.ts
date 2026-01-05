import { createApp } from 'vue';
import { isJRLine } from '../logic/lineChecker';
import { calculateDiscountFare } from '../logic/fareCalculator';

import '../main.css'; // Tailwind CSS
import DiscountTag from '../components/DiscountTag.vue';

const ROUTE_SELECTOR = '.routeDetail';
const TRANSPORT_SELECTOR = '.transport';
const FARE_SELECTOR = '.fare';
const PROCESSED_CLASS = 'jre-discount-processed';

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

const processRoute = (routeElement: Element) => {
  if (routeElement.classList.contains(PROCESSED_CLASS)) return;
  routeElement.classList.add(PROCESSED_CLASS);

  // Check if it's a JR line
  const transportElements = routeElement.querySelectorAll(TRANSPORT_SELECTOR);
  let isTargetLine = false;
  transportElements.forEach((el) => {
    if (el.textContent && isJRLine(el.textContent)) {
      isTargetLine = true;
    }
  });

  if (!isTargetLine) return;

  // Find fare element
  const fareElement = routeElement.querySelector(FARE_SELECTOR);
  if (!fareElement || !fareElement.textContent) return;

  const price = parsePrice(fareElement.textContent);
  if (price === null) return;

  const discountPrice = calculateDiscountFare(price);

  // Create mount point
  const mountPoint = document.createElement('span');
  // Insert after the fare element
  fareElement.after(mountPoint);

  // Mount Vue component
  const app = createApp(DiscountTag, { price: discountPrice });
  app.mount(mountPoint);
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
