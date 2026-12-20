"""Re-plot the StateSpaceDynamics.jl LDS benchmark (JOSS Fig.) from the repo's CSV.
Same data (median of runs), same line styles/colors/markers; clearer labels."""
import csv, statistics as st, collections, sys
import matplotlib; matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.lines import Line2D

src, out = sys.argv[1], sys.argv[2]
runs = collections.defaultdict(list)
for r in csv.DictReader(open(src)):
    if r['success'] == 'true':
        runs[(r['implementation'], int(r['latent_dim']), int(r['obs_dim']), int(r['seq_len']))].append(float(r['time_sec']))
med = {k: st.median(v) for k, v in runs.items()}

style = {  # identical to plotting.jl / the JOSS figure
    'Dynamax':               dict(color='#0072B2', ls='-',  marker='o', ms=6.5),
    'StateSpaceDynamics.jl': dict(color='#E69F00', ls='--', marker='D', ms=5.5),
    'pykalman':              dict(color='#009E73', ls=':',  marker='s', ms=6.5),
}
order = ['StateSpaceDynamics.jl', 'Dynamax', 'pykalman']
L, O, T = [2, 4, 6, 8], [8, 6, 4, 2], [100, 500, 1000]

plt.rcParams.update({'font.family': 'DejaVu Sans', 'font.size': 11,
                     'axes.spines.top': False, 'axes.spines.right': False})
fig, axes = plt.subplots(4, 4, figsize=(13, 11.5), sharey=True)
for i, o in enumerate(O):
    for j, l in enumerate(L):
        ax = axes[i, j]
        if o < l:
            ax.set_visible(False); continue
        for impl in order:
            y = [med[(impl, l, o, t)] for t in T]
            ax.plot(T, y, lw=2.2, mec='black', mew=0.9, **style[impl])
        ax.set_title(f'latent dim = {l},  obs dim = {o}', fontsize=11, pad=6)
        ax.set_xticks(T); ax.set_xlim(40, 1060); ax.set_ylim(0, 46)
        ax.grid(axis='y', color='#e6e6e6', lw=0.8); ax.set_axisbelow(True)
        if j == 0: ax.set_ylabel('runtime (s)')
        if i == len(O) - 1 or O[i + 1] < l: ax.set_xlabel('sequence length T')
        ax.tick_params(labelleft=True)

handles = [Line2D([], [], lw=2.6, mec='black', mew=0.9, label=k, **{**style[k], 'ms': 8}) for k in order]
fig.legend(handles=handles, loc='lower right', bbox_to_anchor=(0.965, 0.09), frameon=False,
           fontsize=14, handlelength=3.2, labelspacing=0.9,
           title='LDS fit: median runtime\n(lower is faster)', title_fontsize=13, alignment='left')
fig.tight_layout(h_pad=2.2, w_pad=1.6)
fig.savefig(out, dpi=170, facecolor='white')
print('saved', out)
