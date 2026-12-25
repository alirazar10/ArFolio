import { Cloudinary } from "@cloudinary/url-gen";

interface HeroImage {
  imagePublicId: string;
  imagePublicId1: string;
  metaTagImage: string;
}

export const heroImage: HeroImage = {
  imagePublicId: "portfolio/4E6A5969_ghdm1c",
  imagePublicId1: "portfolio/4E6A5969_eep9nh",
  metaTagImage: "portfolio/home_page_e3ajei",
};

// The cloud name is public: it is part of every image address. The default keeps
// the portrait working on deployments that don't set the variable.
export const cld = new Cloudinary({
  cloud: {
    cloudName: process.env.NEXT_PUBLIC_CLOUDINARY_NAME || "da64pikea",
  },
});
