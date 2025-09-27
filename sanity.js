import sanityClient from "@sanity/client";
import imageUrlBuilder from "@sanity/image-url";

const client = sanityClient({
  projectId: "exkx7p0q",
  dataset: "production",
  useCdn: true,
  apiVersion: "2022-10-21",
});

const builder = imageUrlBuilder(client);

export const UrlFor = (source) => builder.image(source);

export default client;
