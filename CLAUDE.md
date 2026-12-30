# Freitas Research Group website (freitas.mit.edu)

Jekyll site published by GitHub Pages straight from the `main` branch (no build step, no plugins
beyond what GitHub Pages supports). Rodrigo maintains it by asking Claude; keep changes small and
content-driven.

## Where content lives
- `_data/publications.yml`: every paper, newest first. `role: lead|collab` (lead = Rodrigo first or last author, plus exceptions he names, marked with a comment), `featured: true` puts it
  in "Selected papers" (home + publications); cards follow the file order, i.e. newest first (Rodrigo's choice, Dec 2026). `home: false` keeps a featured paper off the home page only. `topics` link papers to research themes. `pre_mit: true` marks work from before MIT
  (its own "Before MIT" filter; Led/Collaborations show MIT-era work only).
- `_people/<slug>.md`: one file per person. `group: grad|undergrad|alumni`, `order` sets position.
  Alumni also have `role: phd|postdoc|ms|visiting|undergrad`, `years`, `now`. `profile: true` gives
  them a linked page (body = bio). `pub_names` lists how the person is written in author lists
  (shown in red in author lists); add it when a new member publishes. When someone graduates, change `group` to `alumni` and fill in
  `role`, `years`, `now`; don't delete the file.
- `_data/research.yml`: research intro and themes (edited with Rodrigo, Dec 2026; field description, no result lists or paper links). `intro` is also the home-page hero text, so one edit updates both.
- `_data/gallery.yml`: Gallery, split into pages by section (`sections:` with `id`, `title`, `items`; first section is /gallery/, others /gallery/<id>/ from `gallery/<id>.html`). Newest group-led work first within a section; `paper:` links a publication by its exact title. If you change a paper title in publications.yml, update it here too (an unmatched title silently drops the link).
  Captions (style set with Rodrigo, Dec 2026): one or two short sentences saying what the viewer sees, not the full science; explain colors only when needed. The linked journal shows abbreviated via `_data/journals.yml` (add new journals there).
- Single source: Selected papers (home + publications), Research key papers and the publications list all render from `_data/publications.yml` (card figure = its `image`). Never copy paper info into another file.
- Page widths (Rodrigo's choice, Dec 30, 2026): `width:` in a page's front matter. `full` = images and cards fill the screen (Home, Publications,
  Gallery), `split` = Research (large figures, text column fixed), `text` = narrow reading column (Prof. Freitas, Join us); none = 1240px (Group members,
  Contact). Header is always full width. On big monitors card rows are sized for 6 papers on Home and 10 on Publications (end of `style.css`): adjust if the counts change.
- `_config.yml`: nav, top banner (`banner.text: ""` hides it), PI info and honors.
- Rodrigo's figure sources: Dropbox `miscellaneous/illustrations` and `manuscripts/important ones`
  (the latter = his most important papers = the featured set).
- PDFs: `assets/docs/` (no Dropbox links on the site). `CV-Rodrigo-Freitas.pdf` is a copy of Dropbox
  `CV/main.pdf`: whenever Rodrigo recompiles his CV (or after an "update publications"), recopy it from his Mac.
  `Guide-Freitas-Research-Group.pdf` comes from Dropbox `miscellaneous/research group/website/`.
- Images: `assets/img/people/` (resize to <=600px), `assets/img/research/`. Convert GIFs to MP4.
- Figures: always use the original file at full quality (never a crop/screenshot of a web copy or paper). Card figures
  should fill the 16:10 card with as little white space as possible.
- `assets/img/cells/`: 18 card-ready alloy cell renders (1920x1200, cube at full height). Use one as the card figure
  for a featured paper with no striking figure of its own (in use, chosen to look good together in the card grid: fcc_dis_YOG = Nat Commun 2026 SRO evolution (solid solution, Rodrigo's ask), fcc_D022_MB = J Mol Liq, fcc_dis_MYBO = npj 2025 (teal)).
  Cards use a `card-<name>.jpg` version: cube keyed off white onto a soft radial glow in a hue matching its atoms, plus a soft
  drop shadow (chosen by Rodrigo, Dec 2026); make the same for any new one.
  Other card figures on white get the same glow behind them (`<card>-glow.jpg`, multiply blend on the white, no shadow);
  script in project files card-backgrounds/scripts/figglow.py. Pick an unused one. Source: Rodrigo's `cells_18_individual` renders; the grid version is in the gallery (Roadmap paper).

## Updating publications ("update publications")
Rodrigo's CV is the single source for publications: Dropbox `/Rodrigo Freitas/CV/main.tex`
(read it with the Dropbox connector; on his Mac it is `~/MIT Dropbox/Rodrigo Freitas/CV/main.tex`).
Use the "Journal Publications" section only; skip commented-out (`%`) items.

Field mapping, CV `\item` -> `_data/publications.yml`:
- ``` ``Title'' ``` -> `title` (drop LaTeX: `$\Sigma5$` -> Σ5, `CrNi$_2$` -> CrNi₂, `I$_\mathrm{h}$` -> Ih).
- Author line -> `authors`, same order and spelling; `$^*$` -> `*` (equal contribution).
  A `\textit{Section:}` line (Roadmap) goes in front: `Section “...”: names`.
- Journal line -> `venue`, year in parentheses -> `year`. `\textit{Submitted (YYYY)}` -> `year: preprint`,
  `venue: arXiv` if it has an arXiv id, else `venue: Preprint`.
- `DOI: \href{https://doi.org/X}` -> `doi: X`. arXiv ids -> `url: https://arxiv.org/abs/<id>` (never the PDF,
  never the 10.48550 DOI). Other links (`\texttt{Link}`) -> `url`, the abstract/forum page, not a PDF.
- `See also: \href{u}{Name}` -> `press: [{name, url}]`. Italic notes (Editors' Suggestion, collections) -> `note`.
- Volume/pages are not shown on the site.

Categories:
- `role: lead` if Rodrigo is first or last author, else `collab`. Overrides (keep the comment):
  Nat Commun 2026 "On the nature of chemical short-range order evolution" = lead;
  Nat Commun 2022 "Dual phase patterning..." = collab.
- `pre_mit: true` for papers from 2022 and earlier, except MRS Communications 2022
  ("Machine-learning potentials for crystal defects") and Nat Commun 2022 dual-phase.
- New members who appear as authors need `pub_names` in their `_people` file.

Steps:
1. Diff every CV entry against publications.yml: missing, extra, and any field mismatch.
2. Apply factual changes directly (new papers, preprint -> published, titles, authors, DOIs, years),
   keeping newest-first order. If a title changes, update `paper:` in `_data/gallery.yml` too.
3. Ask Rodrigo only about judgment calls: category overrides, whether to feature a new paper,
   and its card figure/topics. If the CV itself looks wrong (checked against the paper), say so; don't edit the CV unasked.
4. Build, push, and report a short list of what changed.

## Rules
- Never invent author lists, years or DOIs: copy them from the paper or ask.
- arXiv links always go to the abstract page (arxiv.org/abs/...), never the PDF.
- Run `jekyll build` and check for errors before pushing.
- The site is live at https://freitas.mit.edu (since Dec 23, 2026): whatever reaches `main` is public within minutes.
  Push directly to `main`, no PR needed (Rodrigo's choice, Dec 23, 2026).
- Never delete the `CNAME` file: it is what connects freitas.mit.edu to this repo.
- Site must stay accessible (alt text, headings in order) per MIT policy.
