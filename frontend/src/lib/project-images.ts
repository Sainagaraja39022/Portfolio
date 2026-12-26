const conceptualImages = new Set([
  "/images/instrument-cluster.svg",
  "/images/banking-project.svg",
  "/images/aws-project.svg",
]);

export function isConceptualProjectImage(image: string | null): boolean {
  return image !== null && conceptualImages.has(image);
}

export function isProjectScreenshot(image: string | null): boolean {
  return image === "/images/trip-splitter-screenshot.png"
    || image === "/images/portfolio-screenshot.png";
}

export function isFullFrameProjectImage(image: string | null): boolean {
  return image === "/images/aws-project.svg";
}

export function isVehicleReferenceImage(image: string | null): boolean {
  return image === "/images/gm-cabin-reference.webp";
}

export const vehicleReferenceGallery = [
  {
    src: "/images/gm-escalade-cabin.webp",
    alt: "Cadillac Escalade IQ cabin with wide dashboard displays",
    width: 768,
    height: 768,
  },
  {
    src: "/images/gm-hud-reference.webp",
    alt: "Cadillac dashboard with a head-up display viewed from the driver's seat",
    width: 1536,
    height: 768,
  },
  {
    src: "/images/gm-corvette-reference.webp",
    alt: "Chevrolet Corvette cockpit with digital instrument display",
    width: 1536,
    height: 768,
  },
];
