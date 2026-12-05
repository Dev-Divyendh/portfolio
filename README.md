# Hi, I’m Dev Divyendh Dhinakaran

I’m a software engineer focused on generative AI and agentic systems. I build agents that can find evidence, use tools with the right permissions, and ask for help when they need it. This repository hosts my personal profile and portfolio.

[Visit my portfolio](https://dev-divyendh.github.io/portfolio/) · [GitHub profile](https://github.com/Dev-Divyendh) · [LinkedIn](https://www.linkedin.com/in/dev-divyendh-dhinakaran)

## What’s on the site

You’ll find my experience, education, AI and software engineering toolkit, edge-inference research, and résumé. The featured case studies cover an enterprise knowledge agent, search ranking, transaction-risk monitoring, a containerized microservice, and machine unlearning.

I built the site with Astro, TypeScript, CSS, and Motion. It includes light and dark themes, scroll-linked transitions, and an interactive walkthrough of the knowledge agent using examples from its synthetic dataset. Animations respect the visitor’s reduced-motion setting.

## Develop locally

Use Node 24 and pnpm 11.25.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the local URL with the `/portfolio/` path. Use `pnpm build` to generate the static site in `dist/`, and `pnpm preview` to serve that build using the same base path.

Update profile content in `src/data/profile.ts` and project case studies in `src/data/projects.ts`. Contact offers email, LinkedIn, and GitHub. The email composer builds a local `mailto:` draft and hands it to the visitor’s email app. The résumé link opens the supplied PDF in `public/resume/`.

## Editorial images

The portfolio uses the supplied portrait and four illustrative photographs created with the built-in ImageGen tool. The generated images are under `public/images/`.

<details>
<summary>Image prompts</summary>

- `editorial-edge.webp` — Photorealistic landscape 3:2 editorial still life used to illustrate a portfolio research article about running deep learning at the edge. Macro three-quarter angle of a plausible small single-board computer, two slim charcoal USB accelerator sticks and braided cord resting on a smoked warm walnut lab table, board materials and copper heat sink finely rendered. Directional amber desk lighting, shallow depth of field but clear hardware, dark espresso shadows, black and warm metallic textures, restrained design. Hardware is generic without labels, not the original experiment or any named product photograph. No text, logos or watermark. Original standalone photo.
- `editorial-agent.webp` — Photorealistic landscape 3:2 editorial photo backdrop for a software portfolio case study about an enterprise knowledge agent. Shot looking down at dark walnut, stacked warm off-white archival index cards and slim translucent smoky acrylic dividers, with one muted rust tab, sharply framed diagonal composition. Directional beam of amber studio daylight, richly tactile paper and soft shadows. Make left and upper outer edges visually interesting, keep central-right surface calm and moderately dark so a separate real interface overlay can read clearly. The photo has no readable writing, no actual dashboard, no people, no logo, no watermark. Original premium magazine still life.
- `editorial-search.webp` — Photorealistic landscape 3:2 editorial photo backdrop for a software portfolio project about search ranking. A matte champagne-metal loupe lies on layered unprinted ivory paper and a smoky amber optical sheet on dark walnut, a slightly reflected edge shows glass depth. Tight top-down fashion-magazine type composition with main physical object in upper right and blurred softer left/lower edges for a separate overlay. Late afternoon side light, fine subtle grains, dominant warm cream/cognac/espresso. No legible text, no logo or watermark, no fabricated UI. Original still life.
- `editorial-risk.webp` — Photorealistic landscape 3:2 editorial photograph for a software portfolio data analysis and transaction risk case study. A small collection of machined matte black metal cylinders and a terracotta disk of subtly different heights on a matte dark brown studio surface, arranged in a clear diagonal with a small spot of ivory window light. A physical metaphor for a series of measurements and a singled-out exception, understated and credible. Sparse composition with object cluster on the left leaving right half darker for a separate software diagram. Rich side-lit texture, not 3D illustration, original editorial studio photography. No logos, lettering, annotations, watermarks or fake UI.

</details>

## GitHub Pages

The site uses `https://dev-divyendh.github.io/portfolio/`. Select **GitHub Actions** under **Settings → Pages → Build and deployment** in `Dev-Divyendh/portfolio`. The workflow builds pull requests and publishes changes pushed to `main`. You can also run **Build and deploy portfolio** from the Actions tab.

Before each deployment, the workflow fetches my public repository metadata for **More Projects**. The scheduled run starts at minute 17 each hour. Featured projects and the four hand-edited archive entries are maintained in `src/data/projects.ts`. Local builds use those entries and work offline. A failed refresh leaves the last published version in place.

GitHub can pause scheduled workflows after 60 days of inactivity in a public repository. Re-enable the workflow from the Actions tab if GitHub pauses it.

To update the résumé, replace `public/resume/Dev-Divyendh-Dhinakaran-Resume.pdf` using the same filename and push the change to `main`.
