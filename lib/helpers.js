import { client } from "./sanity";
import imageUrlBuilder from "@sanity/image-url";

const builder = imageUrlBuilder(client);

function imageUrlFor(source) {
  return builder.image(source);
}

export { imageUrlFor };
