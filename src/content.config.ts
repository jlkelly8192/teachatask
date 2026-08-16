import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const tasks = defineCollection({
  loader: glob({ base: './src/content/tasks', pattern: '**/*.md' }),
  schema: z.object({
    slug: z.string(),
    title: z.string(),
    summary: z.string(),
    verdict: z.enum(['teachable', 'teachable_with_guardrails', 'do_not_teach']),
    function: z.enum([
      'finance', 'ops', 'sales', 'marketing', 'recruiting', 'support', 'exec',
    ]),
    systems: z.array(z.string()),
    has_api: z.boolean(),
    agent: z.enum(['grok-bot', 'cowork', 'chatgpt-work']),
    agent_version: z.string(),
    recorded_minutes: z.number(),
    runs_total: z.number(),
    runs_success: z.number(),
    net_minutes_per_week: z.number(),
    silent_wrong: z.string(),
    video: z.union([z.string().url(), z.null()]),
    published: z.coerce.date(),
    updated: z.coerce.date(),
  }),
});

const essays = defineCollection({
  loader: glob({ base: './src/content/essays', pattern: '**/*.md' }),
  schema: z.object({
    slug: z.string(),
    title: z.string(),
    summary: z.string(),
    published: z.coerce.date(),
    updated: z.coerce.date(),
  }),
});

export const collections = { tasks, essays };
