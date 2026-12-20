export type Pub = {
  title: string;
  authors: string[];          // exact order; "J. Fourie" gets highlighted
  venue: string;
  year: number;
  links: { label: string; href: string }[];
  note?: string;
};

export const ME = 'J. Fourie';

export const publications: Pub[] = [
  {
    title: 'Diurnal rhythms of choice: a novel state-dependent drift diffusion model uncovers time-dependent changes in rat decision making',
    authors: ['R. A. Senne', 'H. Xia', 'H. F. Duebel', 'Q. Do', 'G. A. Kane', 'J. Fourie', 'S. Ramirez', 'B. DePasquale', 'B. B. Scott'],
    venue: 'bioRxiv (preprint)',
    year: 2026,
    links: [
      { label: 'Preprint', href: 'https://www.biorxiv.org/content/10.64898/2026.05.25.727672v1' },
      { label: 'Code', href: 'https://github.com/depasquale-lab/24_Hour_Behavior' },
    ],
  },
  {
    title: 'StateSpaceDynamics.jl: A Julia package for probabilistic state space models (SSMs)',
    authors: ['R. A. Senne', 'Z. Loschinskey', 'J. Fourie', 'C. Loughridge', 'B. DePasquale'],
    venue: 'Journal of Open Source Software 10(115), 8077',
    year: 2025,
    links: [
      { label: 'Paper', href: 'https://doi.org/10.21105/joss.08077' },
      { label: 'Code', href: 'https://github.com/depasquale-lab/StateSpaceDynamics.jl' },
      { label: 'Docs', href: 'https://depasquale-lab.github.io/StateSpaceDynamics.jl/stable' },
      { label: 'Write-up', href: '/projects/statespacedynamics/' },
    ],
  },
];

/** Technical notes: PDFs live in /public/papers. Shown only once the file exists. */
export const notes = [
  {
    title: 'Inverse-Wishart priors for covariance estimation',   // TODO: use the PDF's real title
    summary:
      'Supplementary derivation. TODO: one or two sentences on what the note derives and where it is used.',
    file: 'papers/inverse-wishart-prior',   // -> public/papers/inverse-wishart-prior.pdf
  },
];
