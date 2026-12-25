# 2026 Personal Year Review - Brief Document

This brief document tracks the core sections and narrative direction for the 2026 Personal Year Review web experience.

---

## 1. Hero - What This Page Is About

**Selected Concept: Scramble-Text Year Reveal**

- Large-scale typography headline displaying **"2026"** with a scramble-text/typewriter reveal animation
- Subtle background layer: floating particle field or minimal grid canvas
- Animation powered by **animejs** using `scrambleText` for the year (numbers mode, controlled settleRate)
- Frames 2026 as an "epoch" — not just a calendar year
- Secondary tagline describing the year's scope

**AnimeJS implementation reference:**

```js
import { scrambleText, animate } from 'animejs';

animate(target, { innerHTML: scrambleText(
{
  text: '2026',
  chars: "numbers",
  settleRate: 10,
}
) });
```


---

## 2. Why/How It Started - New Year's Resolutions & Major Goals

**The Setup (New Year's Resolution):**
At the start of 2026, I set two major goals that would define the year's direction and purpose:

**Major Goal 1: Become Fluent in English Speaking**
- Targeted improving English speaking skills through consistent practice
- Immersion through media, conversation, and deliberate language exercises
- Measured progress through regular self-assessment and real-world usage

**Major Goal 2: Get a Remote Job**
- Set as a career pivot goal to transition to remote work
- Focused on building remote-ready skills, portfolio, and job search strategy
- **Result: Achieved** - This goal was successfully accomplished during the year

**Narrative Connection:**
These two goals represent the personal and professional growth pillars of 2026. The English fluency goal speaks to communication skills and personal development, while the remote job goal represents career transformation and lifestyle change. Together, they frame the year as a period of intentional growth, skill-building, and achieving meaningful milestones.

**How This Shaped the Year:**
- Time was allocated weekly toward English practice and language immersion
- Job search was treated as a project with milestones, applications, and interviews
- Both goals required discipline, consistency, and stepping out of comfort zones
- The achievement of the remote job goal provided new opportunities and perspectives that influenced the rest of the year's projects and experiences

---

## 3. CEFR Score Progress

- Plot monthly Core, Speaking, and Writing scores from `public/data/CEFR-Score.csv`; show months only, not exact dates.
- Use a 300–600 chart scale. Mark 300+ as B1 and 400+ as B2 Upper Intermediate.
- Label each line at its latest point with a larger pulsing marker instead of a separate legend.
- Show a tooltip when a skill first reaches a new level; retain hover/focus tooltips on score points.
- Use the sage, olive, violet, and cream light-section palette. Start line drawing and milestone walkthrough only when the chart enters the viewport.
- After the chart, show a dark “work behind the numbers” vignette: rotate learning topics in order through six randomized grid cells and crossfade three personal notes. Pause both loops outside the viewport; show a static version for reduced motion.

---

## 4. Village Reset - April

**Selected Concept: A Quiet Interlude**

Create a deliberate pacing shift after the language-learning vignette: a warm, spacious pause before the next stretch of building and shipping.

**Narrative:**
- In April, I went back to my village for a deliberate pause before the next stretch of shipping.
- The slower setting gave me room to think, but I lost momentum with my British English practice.
- Keep the reflection honest and balanced: the visit was a reset, while language practice temporarily slipped.

**On-page copy:**
- Section marker: **04 / APRIL — A CHANGE OF PACE**
- Title: **Village reset.**
- Reflection: “In April, I went back to my village—a deliberate pause before the next stretch of shipping. There was room to think, but I lost momentum with my British English practice.”
- Quiet detail: **“0 notifications. Space to think.”**

**Visual and motion direction:**
- Shift to a soft warm paper/stone background with restrained olive and earth-tone accents, maintaining the existing editorial typography and layout language.
- Pair the copy with a minimalist SVG line illustration of village rooftops, trees, rolling hills, and a path.
- Fade in the illustration gradually as the section enters view; reveal the sun and drawn lines in a slow sequence. Keep the movement quiet rather than celebratory.
- Present the zero-notifications detail as a small typographic footer, not a dashboard metric.
- On narrow screens, stack the story and illustration; retain the detail as a compact footer.
- Respect reduced-motion preferences and keep all narrative text available without animation.

---

## 5. The Breakout Repo - May

**Selected Concept: Monochrome Repository Card**

Feature [saurabhv749/supertonic3-voice-clone](https://github.com/saurabhv749/supertonic3-voice-clone), the most-starred project and catalyst that helped me get hired.

**Project details:**
- 98 stars and 31 forks.
- Trains voice styles from JSON files for the Supertone / supertonic-3 model.
- Low GPU footprint: approximately 2.6 GB peak memory.
- Typical training takes 6–30 minutes, depending on source voice and dataset size.
- Supports single-speaker cloning and style extraction; accent or complex-prosody training may take longer.

**Visual and interaction direction:**
- Use a dark monochrome repo card with the repository owner/name, language, and outbound GitHub link.
- Animate the star count from 0 to 98 when the section enters the viewport; show the final count immediately when reduced motion is preferred or viewport observation is unavailable.
- Show forks and the three concise project highlights alongside the repository card.
- Add a restrained pointer-driven 3D tilt on hover; disable it for reduced-motion preferences and non-hover/touch input.
- Keep the story and stats responsive, keyboard accessible, and understandable without animation.

---

## 6. Four-Project Sprint - June–July

**Selected Concept: Four-Card Bento Grid**

Show four builds from the June–July stretch: Aura-TTS, Kalpana-256, bucket t2i, and Dreamlite LoRA Trainer.

**Card content:**
- Use a simple inline SVG icon, project title, and editable short-description template on each card.
- Aura-TTS: Next.js text-to-speech API platform.
- Kalpana-256: local ONNX text-to-image project; reserve a spec badge for CPU footprint and model size, to be filled with verified values.
- bucket t2i: multi-resolution Stable Diffusion training repository.
- Dreamlite LoRA Trainer: LoRA training tool.

**Visual direction:**
- Present the four projects in an asymmetric responsive bento grid, with distinct but coordinated cards.
- Keep the section light with a cool pale-blue dominant background and restrained teal accents.
- Use compact project-type labels and maintain clear contrast and readable text.
- Stack cards on narrow screens.
- Keep descriptions as editable placeholders until final project copy is supplied.

---

## 7. The Offer - August

**Selected Concept: A Signal from Project to Role**

Tell the pivotal sequence from the public GitHub project to a direct founder outreach, a short interview, and the AI Integration Engineer role.

**Timeline:**
- **24 August:** A Noida-based founder reaches out directly on GitHub after seeing the Supertone voice-clone project.
- **26 August:** A quick 15-minute interview.
- **Outcome:** AI Integration Engineer.

**Visual and motion direction:**
- Keep this section light, using a warm paper/apricot background with ink-dark text and coral/gold accents.
- Use a bold oversized headline, existing display/mono font pairing, and a custom SVG signal illustration linking repo → message → role.
- Animate the signal drawing, timeline line, and event markers only when the section enters view.
- Emphasize the role in a bright outcome card; avoid adding unprovided claims or dates.
- Keep the story legible on mobile and provide a complete static presentation for reduced-motion preferences.

---

## 8. Browser-Native Agents - September

**Selected Concept: Simulated Browser Agent Walkthrough**

Show how a deep dive into smol-agents and context engineering led to InEx: a PWA expense tracker with an in-browser JavaScript and Gemini API coding agent, built without a heavy backend.

**Visual and interaction direction:**
- Keep the section light with a pale lavender canvas and an inset browser-style terminal panel.
- Label the terminal clearly as a simulated walkthrough, not a live session.
- Type the conceptual flow into the terminal when it enters view; pause typing when the section leaves view.
- Include a static, accessible transcript and show all lines immediately for reduced-motion preferences or when viewport observation is unavailable.
- Stack the content and terminal panel on narrow screens.

---

## 9. Harnesses & Orchestration - October

**Selected Concept: Prompt → Context → Tool → Output**

Extend the September agent and context-engineering story with a deeper focus on the harness and workflow surrounding an agent.

**Visual and motion direction:**
- Continue the light lavender palette and typography from the Browser-Native Agents section.
- Show a clean four-node SVG flow diagram: Prompt → Context → Tool → Output.
- Animate small dots along the connecting paths while the diagram is in view; pause them off-screen and keep a static flow for reduced motion.
- Keep each node labeled and understandable on narrow screens.

---

## 10. Papertrail - November

**Selected Concept: The $0.00007 Invoice**

Introduce Papertrail, a local-first AI tool that reads PDF bills and invoices, extracts their fields, checks the math, and exports clean Excel files. It runs on the user's PC with their choice of AI model; with a locally running vLLM server, the workflow can stay fully local.

**Product details:**
- Hero stat: **$0.00007 per PDF invoice.**
- Offer a 15-day free trial, followed by a one-time **$5** license fee.
- Make clear that fully local processing is available when connected to a local vLLM server; don't imply every model setup is local.

**Visual and motion direction:**
- Use a warm paper-toned canvas with ink-dark text and restrained green accents, echoing the product's document workflow.
- Make **$0.00007** the oversized hero element. Reveal its digits with a kinetic roll or scramble when the section enters view, then settle on the exact value.
- Show the product flow as PDF → extracted fields → checked totals → Excel, with a compact sample of invoice fields.
- Present the trial and one-time license in a clear, secondary pricing line.
- Keep the final stat and product flow visible without animation for reduced-motion preferences; stack the layout on narrow screens.
- Continue the section with two clearly marked work-in-progress project cards:
  - **bank-statement-parser:** a universal bank-statement parser, following the invoice-parser approach.
  - **Accounting Buddy:** an AI-assisted balance sheet and income statement generator.

---

## 11. Dec & The Real Upgrade - December

**Selected Concept: The Long Game**

Close the year on the ongoing effort to build streams of income: marketing Papertrail, developing Agentic Studio as a work in progress, and actively looking for opportunities on Wellfound. Center hard work, focus, dedication, and patience without implying a finished outcome or inventing hours and metrics.

**Effort to date:**
- **Papertrail:** 600 marketing emails sent.
- **Agentic Studio:** 3M tokens spent building and testing.

**Visual and motion direction:**
- Shift to a calm, spacious warm-neutral canvas as a deliberate year-end exhale.
- Use a measured closing headline and a slow breathing focus circle labeled with the long-game mindset.
- Highlight the 600-email and 3M-token efforts; show Papertrail marketing and Agentic Studio development as distinct, ongoing efforts and include the Wellfound opportunity search.
- Animate the circle only while the section is visible; pause it off-screen and keep it still for reduced-motion preferences.
- Keep all copy visible and stack the layout on narrow screens.

---

## 12. Discovery - Global Portfolio Visits

**Selected Concept: A Snowfall of Signals**

Use the portfolio analytics country, city, and language CSVs to show where visits came from. The language report contains 13 browser-language groups and 922 active-user records; English is 820 (88.9%), Chinese 32 (3.5%), Spanish 18 (2.0%), Portuguese 14 (1.5%), French 12 (1.3%), and the remaining eight groups total 26 (2.8%). These are browser-language categories, not nationality or mother-tongue data.

**Language breakdown recommendation:**
- Use a ranked horizontal bar list with percentage visible alongside each label.
- Keep the top five language groups separate and combine the remaining eight as **Other** so small values remain readable.
- Reveal exact active/new-user counts and share in hover and keyboard-focus tooltips.
- Keep country flags associated only with the separate country report; the CSVs do not connect individual language groups to countries.

**Visual and interaction direction:**
- Use a deep winter-night blue canvas, icy highlights, and restrained falling-snow texture.
- Split the content into two responsive panels: language breakdown and an interactive globe with city markers, plus prominent flags and active-user counts for leading countries.
- Allow globe rotation by pointer drag and keyboard-operable controls; let a city marker reveal its name and reported active-user count.
- Label country/city values as analytics active users, not total visits. The country/language CSV totals differ, and city coordinates may be approximate.
- Pause snow outside the viewport and keep the panel static for reduced-motion preferences.
