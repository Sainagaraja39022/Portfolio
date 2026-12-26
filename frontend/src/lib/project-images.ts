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
