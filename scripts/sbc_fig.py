import numpy as np, matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from scipy.stats import binom
ranks = np.load('/home/claude/ext/jfour1e_SBI-for-Diffusion-Models/npe_outputs/sbc/sbc_ranks.npy')
N, P = ranks.shape; L = 5000; bins = 10
names = [r'$a_0$', r'$\lambda$', r'$v$', r'$B$', r'$\tau$']
lo, hi = binom.ppf([0.005, 0.995], N, 1/bins)
plt.rcParams.update({'font.family': 'DejaVu Sans', 'font.size': 11, 'axes.spines.top': False, 'axes.spines.right': False})
fig, axes = plt.subplots(1, P, figsize=(13, 2.9), sharey=True)
for j, ax in enumerate(axes):
    ax.axhspan(lo, hi, color='#d9d4c7', lw=0, label='99% band if uniform')
    ax.axhline(N/bins, color='#85827a', lw=1, ls='--')
    ax.hist(ranks[:, j], bins=np.linspace(0, L, bins+1), color='#8a2b1d', alpha=.9, edgecolor='white', lw=.6)
    ax.set_title(names[j], fontsize=15); ax.set_xticks([0, L/2, L]); ax.set_xticklabels(['0', '2.5k', '5k'])
    ax.set_xlabel('rank of true value')
axes[0].set_ylabel('count'); axes[0].legend(frameon=False, fontsize=9, loc='upper left')
fig.tight_layout(); fig.savefig('/home/claude/site/public/figures/sbi/sbc-rank-histograms.png', dpi=170, facecolor='white')
print(N, 'datasets', lo, hi)
