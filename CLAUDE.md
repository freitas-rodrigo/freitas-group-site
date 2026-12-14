# Freitas Research Group website (freitas.mit.edu)

Jekyll site published by GitHub Pages straight from the `main` branch (no build step, no plugins
beyond what GitHub Pages supports). Rodrigo maintains it by asking Claude; keep changes small and
content-driven.

## Where content lives
- `_data/publications.yml`: every paper, newest first. `role: lead|collab` (lead = Rodrigo first or last author, plus exceptions he names, marked with a comment), `featured: true` puts it
  in "Selected papers" (home + publications). `topics` link papers to research themes. `pre_mit: true` marks work from before MIT
  (its own "Before MIT" filter; Led/Collaborations show MIT-era work only).
- `_people/<slug>.md`: one file per person. `group: grad|undergrad|alumni`, `order` sets position.
  Alumni also have `role: phd|postdoc|ms|visiting|undergrad`, `years`, `now`. `profile: true` gives
  them a linked page (body = bio). `pub_names` lists how the person is written in author lists
  (shaded gray in author lists); add it when a new member publishes. When someone graduates, change `group` to `alumni` and fill in
  `role`, `years`, `now`; don't delete the file.
- `_data/research.yml`: research intro and themes (edited with Rodrigo, Dec 2026; field description, no result lists or paper links). `intro` is also the home-page hero text, so one edit updates both.
- `_data/gallery.yml`: Gallery page, newest group-led work first; `paper:` links a publication by its exact title. If you change a paper title in publications.yml, update it here too (an unmatched title silently drops the link).
- Single source: Selected papers (home + publications), Research key papers and the publications list all render from `_data/publications.yml` (card figure = its `image`). Never copy paper info into another file.
- `_config.yml`: nav, top banner (`banner.text: ""` hides it), PI info and honors.
- Rodrigo's figure sources: Dropbox `miscellaneous/illustrations` and `manuscripts/important ones`
  (the latter = his most important papers = the featured set).
- Images: `assets/img/people/` (resize to <=600px), `assets/img/research/`. Convert GIFs to MP4.

## Rules
- Never invent author lists, years or DOIs: copy them from the paper or ask.
- arXiv links always go to the abstract page (arxiv.org/abs/...), never the PDF.
- Run `jekyll build` and check for errors before pushing.
- Until freitas.mit.edu points here, push to `main` (it only updates the github.io preview).
  After launch, work on a branch and open a PR unless Rodrigo says to publish directly.
- Site must stay accessible (alt text, headings in order) per MIT policy.
