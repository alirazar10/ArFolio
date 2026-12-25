import {
  IoLogoFacebook,
  IoLogoGithub,
  IoLogoInstagram,
  IoLogoLinkedin,
} from "react-icons/io5";
import { FaXTwitter } from "react-icons/fa6";
import { SiFiverr } from "react-icons/si";
import type { IconType } from "react-icons";

/** Icons for the `icon` names used in data/social-links.json. */
export const ICONS: Record<string, IconType> = {
  facebook: IoLogoFacebook,
  github: IoLogoGithub,
  linkedin: IoLogoLinkedin,
  twitter: FaXTwitter,
  instagram: IoLogoInstagram,
  fiverr: SiFiverr,
};
