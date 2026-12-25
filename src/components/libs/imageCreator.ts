import { limitFit } from "@cloudinary/url-gen/actions/resize";
import { format, quality } from "@cloudinary/url-gen/actions/delivery";
import { cld } from "@/configs/cloudinary";

/** Cloudinary URL for an image, scaled down to `width` if it is larger. */
export const generateImageUrl = (imagePublicId: string, width: number): string =>
  cld
    .image(imagePublicId)
    .resize(limitFit().width(width))
    .delivery(format("auto"))
    .delivery(quality("auto"))
    .toURL();
