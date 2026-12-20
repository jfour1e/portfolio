/**
 * Reading log shown on the home page.
 * status: 'reading' -> "Currently reading"; 'read' -> "Recently read" (newest first).
 * take: your own 2–4 sentence opinion. Leave '' and it is simply hidden on the live site.
 * Apostrophes: use ’ (Option-Shift-]) or \' inside these single-quoted strings.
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
    title: 'Statistical Learning Theory for Control: A Finite Sample Perspective',
    authors: 'A. Tsiamis, I. Ziemann, N. Matni, G. J. Pappas',
    venue: 'arXiv:2209.05423',
    year: 2022,
    href: 'https://arxiv.org/abs/2209.05423',
    status: 'reading',
    why: 'A survey of finite-sample results for learning to control unknown systems, focused on linear system identification and the linear quadratic regulator.',
    take: 'Control theory is an area I know little about, but it keeps coming up in neuroscience, from latent representations of motor patterns to robotics.',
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
];

export const interests = [
  // work
  'Latent variable modeling',
  'Machine learning for financial time series',
  'Bayesian inference',
  'Market microstructure & optimal execution',
  'Commodities & energy markets',
  'Derivatives & option pricing',
  'Learning for control',
  'Fast numerical code (Julia, Rust)',
  // outside work
  'Tennis & squash',
  'Climbing & bouldering',
  'Road cycling & running',
  'Jazz',
  'Classic Le Mans race cars',
];
