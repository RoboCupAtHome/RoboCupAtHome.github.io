import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const committees = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/committees' }),
  schema: z.object({
    year: z.number().int().min(2000).max(2100),
    committees: z
      .array(
        z.object({
          name: z.string().min(1),
          email: z.string().email().optional(),
          members: z
            .array(
              z.object({
                name: z.string().min(1),
                role: z.string().optional(),
                affiliation: z.string().optional(),
              }),
            )
            .min(1),
        }),
      )
      .min(1),
  }),
});

export const collections = { committees };
