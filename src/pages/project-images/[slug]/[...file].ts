import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { APIRoute } from "astro";
import { projects } from "../../../data/projects";

// Only emit files explicitly referenced by published projects.
export function getStaticPaths() {
  return projects.flatMap(({ slug, images }) =>
    [...new Set(images.map(({ image }) => image))].map((image) => {
      const file = image.slice(`/project-images/${slug}/`.length);
      if (image !== `/project-images/${slug}/${file}` || !/^(?:[\w-]+\/)*[\w.-]+\.(png|jpe?g|webp|avif)$/i.test(file)) {
        throw new Error("Invalid project image: " + image);
      }
      return { params: { slug, file } };
    })
  );
}

export const GET: APIRoute = async ({ params }) => {
  const file = params.file!;
  const bytes = await readFile(join(process.cwd(), "src/assets/projects", params.slug!, file));
  const ext = file.split(".").pop()!.toLowerCase();
  return new Response(new Uint8Array(bytes), {
    headers: { "Content-Type": `image/${ext === "jpg" ? "jpeg" : ext}` },
  });
};
