// Above-the-fold assets that must be ready before the loading spinner clears.
// The hero image URLs mirror the background-image values in HeaderPage.css,
// so preloading them here warms the cache for the CSS backgrounds.
export const CRITICAL_IMAGES = [
  "https://res.cloudinary.com/kboyle/image/upload/v1587537963/Portfolio/body-bg.svg",
  "https://res.cloudinary.com/kboyle/image/upload/c_scale,w_583/v1588984244/Portfolio/sky-bg_compressed.jpg",
  "https://res.cloudinary.com/kboyle/image/upload/c_scale,w_142/v1588983133/Portfolio/logo_compressed.png",
];

// CSS font shorthand values, as accepted by document.fonts.load()
export const CRITICAL_FONTS = ['1em "Josefin Sans"', '1em "Carrois Gothic SC"'];

// Failsafe: never hold the spinner longer than this, whatever the network does
export const PAGE_READY_TIMEOUT_MS = 6000;
