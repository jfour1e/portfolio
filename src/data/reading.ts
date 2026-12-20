/**
 * Reading log shown on the home page.
 * status: 'reading' -> "Currently reading"; 'read' -> "Recently read" (newest first).
 * take: your own 2–4 sentence opinion. Leave '' and it is simply hidden on the live site.
 */
export type Paper = {
  title: string;
  authors: string;
  venue: string;
  year: number;
  href: string;
  status: 'reading' | 'read';
  why: string;     // one line: what the paper does
  take: string;    // your opinion — the interesting part
};

export const reading: Paper[] = [
  {
    title: 'Optimal Execution Horizon',
    authors: 'D. Easley, M. López de Prado, M. O’Hara',
    venue: 'Mathematical Finance 25(3)',
    year: 2015,
    href: 'https://onlinelibrary.wiley.com/doi/10.1111/mafi.12045',
    status: 'reading',
    why: 'Asks how long to spread a large order over, trading market impact off against the risk that order flow turns informed while you execute.',
    take: '',
  },
  {
    title: 'A Statistical Physics of Language Model Reasoning',
    authors: 'J. D. Carson, A. Reisizadeh',
    venue: 'arXiv:2506.04374',
    year: 2025,
    href: 'https://arxiv.org/abs/2506.04374',
    status: 'reading',
    why: 'Models chain-of-thought as a drift-diffusion process on a low-dimensional manifold with latent regime switching, fit with an SLDS, and uses the inferred regimes to anticipate reasoning failures.',
    take: '',
  },
  {
    title: 'Extracting the dynamics of behavior in sensory decision-making experiments',
    authors: 'N. A. Roy, J. H. Bak, A. Akrami, C. D. Brody, J. W. Pillow',
    venue: 'Neuron',
    year: 2021,
    href: 'https://doi.org/10.1016/j.neuron.2020.12.004',
    status: 'read',
    why: 'PsyTrack: models an animal’s choice strategy as GLM weights that drift smoothly from trial to trial, inferred with a Laplace approximation.',
    take: '',
  },
  {
    title: 'Latent variable model with jumps reveals rich dynamics in hippocampal activity during immobility',
    authors: 'Z. Zheng, I. Garon, I. Zutshi, R. Huszar, G. Buzsáki, A. Williams',
    venue: 'COSYNE',
    year: 2025,
    href: 'https://world-wide.org/eposter/cosyne-25/latent-variable-model-jumps-x0fwhmnm',
    status: 'read',
    why: 'A latent model that infers whether the latent state is moving smoothly or jumping, fit with a simple EM procedure.',
    take: '',
  },
  {
    title: 'A Deep Reinforcement Learning Framework for the Financial Portfolio Management Problem',
    authors: 'Z. Jiang, D. Xu, J. Liang',
    venue: 'arXiv:1706.10059',
    year: 2017,
    href: 'https://arxiv.org/abs/1706.10059',
    status: 'read',
    why: 'Introduced the normalized price-tensor state that made our SAC hedging agent trainable.',
    take: '',
  },
];

export const interests = [
  'State-space & latent-variable models',
  'Simulation-based & Bayesian inference',
  'Identifiability and model validation',
  'Portfolio construction & risk',
  'Machine learning for financial time series',
  'Fast numerical code (Julia, Rust)',
];
