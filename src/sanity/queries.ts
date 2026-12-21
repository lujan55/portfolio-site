import { defineQuery } from "next-sanity";

export const PROJECTS_QUERY = defineQuery(`
  *[_type == "project"] | order(order asc) {
    _id,
    title,
    slug,
    pitch,
    description,
    coverImage,
    stack,
    status,
    liveUrl,
    githubUrl,
    featured
  }
`);
