import { createImageUrlBuilder } from "@sanity/image-url";
import type { Image } from "sanity";
import { clientProjectId, dataset } from "./env";

const builder = createImageUrlBuilder({ projectId: clientProjectId, dataset });

export function urlForImage(source: Image) {
  return builder.image(source);
}
