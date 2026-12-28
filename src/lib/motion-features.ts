// Only the animation features the site uses. MobileMotionGate loads this file
// with a dynamic import: importing "motion/react" itself that way cannot be
// tree-shaken and shipped the whole library (drag, layout…) to every page.
export { domAnimation as default } from "motion/react";
