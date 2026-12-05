import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

const text = z.string().trim().min(1);
const localized = z.object({ id: text, en: text });
const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/);
const webUrl = z.url({ protocol: /^https?$/ });
const period = z.object({ start: month, end: month.optional() });

const skills = defineCollection({
  loader: file('src/content/skills.json'),
  schema: z.object({ order: z.number().int(), title: localized, items: z.array(text).min(1) }),
});

const experience = defineCollection({
  loader: file('src/content/experience.json'),
  schema: period.extend({
    organization: text, role: localized, description: localized,
  }).refine(({ start, end }) => !end || start <= end, { message: 'End month precedes start month' }),
});

const education = defineCollection({
  loader: file('src/content/education.json'),
  schema: period.extend({
    institution: localized, program: localized, description: localized.optional(),
  }).refine(({ start, end }) => !end || start <= end, { message: 'End month precedes start month' }),
});

const projects = defineCollection({
  loader: file('src/content/projects.json'),
  schema: ({ image }) => z.object({
    order: z.number().int(),
    title: text,
    subtitle: localized,
    summary: localized,
    contribution: localized,
    result: localized.optional(),
    technologies: z.array(text).min(1),
    repository: webUrl.optional(),
    demo: webUrl.optional(),
    link: webUrl.optional(),
    image: z.object({ src: image(), alt: localized }).optional(),
  }),
});

const achievements = defineCollection({
  loader: file('src/content/achievements.json'),
  schema: z.object({
    order: z.number().int(),
    type: z.enum(['achievement', 'certificate']),
    title: localized,
    issuer: text,
    date: month.optional(),
    verification: webUrl.optional(),
  }),
});

export const collections = { skills, experience, education, projects, achievements };
