# teachatask.com

A library of tested agent tasks. Not a blog.
Sample cards in this repository are placeholders. They are not tested results.

## Stack

- Astro, static output
- Markdown content collections in src/content/tasks and src/content/essays
- No CMS, database, auth, analytics, or third-party scripts
- System fonts only
- @astrojs/cloudflare adapter, output: static
- Filter UI on /tasks is the only JavaScript

## Run

## Run
npm install
npm run dev

Build:

npm run build

Output is dist/.

## Add a task

Drop a markdown file in src/content/tasks/ with the frozen frontmatter schema.
