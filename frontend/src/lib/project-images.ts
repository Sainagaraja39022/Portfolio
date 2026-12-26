const conceptualImages = new Set([
  "/images/single-plane-hud.png",
  "/images/trip-splitter.png",
  "/images/banking-architecture.png",
  "/images/aws-architecture.png",
]);

export function isConceptualProjectImage(image: string | null): boolean {
  return image !== null && conceptualImages.has(image);
}
