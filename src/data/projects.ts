import { offers, custom } from "./services";

interface Entry {
  title: string;
  kind: string;
  category: string;
  summary: string;
  cover: string;
  story: string;
  features?: string[];
  tech?: string[];
  gallery?: { image: string; caption: string }[];
  service: string;
  order: number;
  published?: boolean;
  featured?: boolean;
  url?: string;
  source?: string;
}

const entries = import.meta.glob<Entry>("./projects/*.json", { eager: true, import: "default" });
export const projects = Object.entries(entries)
  .filter(([, entry]) => entry.published === true)
  .map(([file, entry]) => {
    const slug = file.split("/").pop()!.slice(0, -5);
    const offer = [...offers, custom].find((item) => item.id === entry.service);
    if (!offer || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) throw new Error("Invalid project: " + file);
    const images = [{ image: entry.cover, caption: entry.title }, ...(entry.gallery ?? [])];
    return { ...entry, slug, images, offer };
  })
  .sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));

export type Project = (typeof projects)[number];
