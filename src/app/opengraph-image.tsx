import { HERO } from "@/content";
import { SOCIAL_IMAGE_SIZE, socialImage } from "@/components/libs/socialImage";

export const alt = `${HERO.name}, ${HERO.title}`;
export const size = SOCIAL_IMAGE_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return socialImage(HERO.headline, `${HERO.name}, ${HERO.title}`);
}
