import type { IImage } from "@api/types";
import clsx, { type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge classes with tailwind-merge with clsx full feature */
export default function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function generateRandomId(length = 16) {
  // Generate a random number, convert it to a base-36 string (0-9 and a-z),
  // remove the "0." prefix, and then truncate or extend to the desired length.
  return Math.random()
    .toString(36)
    .substring(2, length + 2);
}

export function isMobile() {
  if (typeof window === "undefined") return null;

  return window.innerWidth < 768;
}

export function getMediaUrl(media?: IImage | null) {
  if (!media) return null;

  return `${media.url}`;
  // return `${import.meta.env.PUBLIC_CMS_API_ENDPOINT}${media.url}`;
}

export function getLink(link: string) {
  // if (link.startsWith("http")) {
  //   return link;
  // }

  return `/${link}`.replaceAll("//", "/");
}
