/** Smaller projects: listed compactly at the bottom of the Projects page. Wording taken from the repos' READMEs and the previous site. */
export const otherProjects = [
  {
    title: 'Regime detection in gold & silver futures',
    sub: 'Hidden Markov Models · information driven sampling',
    body:
      'Hidden Markov models fit to precious-metal futures under three sampling schemes: time bars, volatility bars and directional-change events. A purged K-fold scheme kept look-ahead bias out of the evaluation. In bootstrapped backtests, directional-change sampling gave the most stable regime inference. Live pipeline: Date vendor → AWS EC2 → brokerage REST API.',
    links: [] as { label: string; href: string }[],
  },
  {
    title: 'News-sentiment trading signal',
    sub: 'BERT fine-tuning · RNN',
    body:
      'Fine-tuned a BERT model on a curated set of 35k financial-news samples (~93% validation accuracy). Built a recurrent network relating news flow to next-day equity returns, and an automated daily pipeline for collection, inference, signal ranking and distribution.',
    links: [],
  },
  {
    title: 'Graph algorithms on the California road network',
    sub: 'DS 210 · Rust',
    body:
      'Dijkstra, BFS, graph density and clustering coefficients on the SNAP roadNet-CA graph (~2M nodes), with subgraph sampling to estimate average path lengths.',
    links: [{ label: 'Code', href: 'https://github.com/jfour1e/DS210_Final_Project' }],
  },
];
