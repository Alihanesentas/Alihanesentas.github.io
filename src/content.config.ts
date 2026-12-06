import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const entries = (name: string) =>
  defineCollection({
    loader: glob({ pattern: '**/*.md', base: `./src/content/${name}` }),
    schema: z.object({ title: z.string(), date: z.coerce.date() }),
  });

export const collections = { projects: entries('projects'), posts: entries('posts') };
