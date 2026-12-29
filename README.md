# BatteryAgingFM

**Action-Conditioned Lithium-Ion Battery Aging Forecasting**

[Project Page (GitHub Pages)](https://dovi0129.github.io/BatteryAgingFM/) · [한국어 요약 (README.ko.md)](README.ko.md)

> This public repository hosts the project results page and evaluation figures. Training code, simulator source, and model weights are kept in a private repository while follow-up research is ongoing.

## Abstract

BatteryAgingFM estimates how two counterfactual charging and operating schedules alter a lithium-ion battery's remaining capacity starting from the same partial-cycling history. Instead of predicting along a single fixed protocol, it rolls out paired plans together to estimate the capacity difference $D = 100\,(Q_B - Q_A)/Q_n$ in percentage points of nominal capacity ($Q_n$), attaches calibrated 80% conformal prediction intervals, and abstains whenever the interval crosses zero or touches the tie band.

Across synthetic paired-plan suites, cross-engine PyBaMM SPMe tests, and 60 commercial cells (RWTH Aachen and Oxford Path Dependent Part 3), decoupling physical operating episodes from fixed storage slots resolves out-of-distribution charge-timing sign inversion and reduces real-cell few-shot capacity error by more than 6×.

## Key Design Ideas

- **Shift- and split-invariant episode representation.** Replacing fixed-slot frame convolutions with duration-weighted physical episode summaries prevents extra rest or braking events from shifting slot indices and flipping schedule-comparison signs.
- **Unbounded linear-skip few-shot adaptation.** Passing recent reference-test residuals linearly at $K \ge 1$ avoids saturation on commercial capacity knees while keeping $K = 0$ strictly zero-shot.
- **Window-phase and short-history robustness (`v2.1`).** Adding random-phase 12-hour observation window repacking and short-history branching aligns synthetic training histories with fixed-window commercial logs.

## Quantitative Results

All values are 3-seed means in percentage points of nominal capacity (`pp`), with conformal 80% intervals calibrated exclusively on the synthetic calibration split (1,024 cells). Bold marks the best value per row.

### Paired Operating-Plan Forecasting (`D` MAE, excluding zero-difference controls)

| Benchmark | Zero (`D=0`) | `v1` | `v2-A` | `v2-B` | `v2.1-A` | `v2.1-B` |
|---|---:|---:|---:|---:|---:|---:|
| `test_id` (1,024 cells) | 0.0904 | 0.0722 | 0.0665 | **0.0644** | 0.0669 | 0.0652 |
| `test_ood` (1,024 cells) | 0.1123 | 0.1232 | **0.0901** | 0.0966 | 0.0931 | 0.0917 |
| `test_ood` charge-timing direction (fixed rule: 85.0%) | — | 46.1% | 84.4% | **85.7%** | 84.7% | 85.3% |
| `short_test` (512 cells, 16–128 ep) | 0.0912 | — | **0.0669** | 0.0734 | 0.0681 | 0.0708 |
| `ext_test` (512 cells, std / knee / slow-fade) | 0.1646 | — | 0.1602 | **0.1521** | 0.1605 | 0.1535 |
| PyBaMM SPMe `interstitial` (96 pairs) | **0.0009** | 0.0106 | 0.0141 | 0.0319 | 0.0247 | 0.0283 |
| PyBaMM SPMe `solvent` (96 pairs) | **0.0001** | 0.0103 | 0.0140 | 0.0323 | 0.0248 | 0.0287 |

### Commercial Real-Cell Transfer and 12 h Repacking Error (Current `Q` MAE, common queries)

| Benchmark | Field baseline | `v1` | `v2-A` | `v2-B` | `v2.1-A` | `v2.1-B` |
|---|---|---:|---:|---:|---:|---:|
| 12 h window repacking (1,024 val cells, 4 phases) | — | — | 3.63–4.49 | 3.68–5.80 | 2.92–3.26 | **2.64–2.92** |
| RWTH 48 cells, `K=0` (625 common) | `hist_gbdt` 34.78 | 36.12 | 37.93 | 42.05 | **33.17** | 34.48 |
| RWTH 48 cells, `K=3` (625 common) | `linear_efc` **1.85** / `last_rpt` 5.22 | 17.69 | 2.69 | 2.40 | 2.79 | 2.63 |
| Oxford Part 3, 12 cells, `K=0` (70 common) | `hist_gbdt` **2.82** / `nominal` 13.21 | — | 3.58 | 7.81 | 5.19 | 4.92 |
| Oxford Part 3, 12 cells, `K=3` (70 common) | `hist_gbdt` **0.76** / `linear_efc` 1.04 | — | 3.19 | 3.65 | 3.23 | 3.44 |

## Key Figures

![Eight-axis benchmark summary across v1, v2-A/B, and v2.1-A/B](figures/fig_axes_comparison.png)

![Out-of-distribution charge-timing recovery comparing ground truth, v1, v2-A, and v2-B](figures/fig_ood_charge_timing.png)

![RWTH commercial cell K=1 and K=3 trajectories comparing v1 and v2-B](figures/fig_rwth_adaptation.png)

![Twelve-hour repacking error across phases and minimum-voltage sensitivity](figures/fig_repack_and_vmin.png)

## Scope and Limitations

- **Cross-engine physics scale (PyBaMM SPMe).** Under uncalibrated literature SEI parameters (`OKane2022`), nonzero 32-day schedule differences are 19–260× smaller than in `test_id`; all neural models have higher `D` MAE than `D=0` on SPMe and on the synthetic slow-fade stratum.
- **Real-cell counterfactual scope.** Commercial datasets contain a single observed trajectory per cell, so RWTH and Oxford Part 3 evaluate capacity `Q` rather than paired difference `D`. At `K=3`, `linear_efc` achieves lower error on RWTH (`1.85 pp`), and `hist_gbdt` (`0.76 pp`) and `linear_efc` (`1.04 pp`) achieve lower error on Oxford Part 3.
- **High-rate schedule permutations (2–3 C).** Above the 1 C training ceiling (`test_ood` `ess_permute`), self-heating reverses 35.2% of ground-truth signs; `v2` and `v2.1` retain low-rate signs (~45% direction accuracy).
- **Evaluation status of real datasets.** Oxford Part 3 was a blind held-out test for `v2`; for `v2.1`, both RWTH and Oxford Part 3 were previously seen test sets.

## Public Datasets Referenced

- **RWTH Aachen 48-cell dataset**: Li et al. (2021), *Journal of Power Sources*, [doi:10.1016/j.jpowsour.2021.230024](https://doi.org/10.1016/j.jpowsour.2021.230024), [RWTH Publications](https://publications.rwth-aachen.de/record/818642) (CC BY 4.0).
- **Oxford Path Dependent Battery Degradation Dataset 3**: [Oxford University Research Archive](https://ora.ox.ac.uk/objects/uuid:78f66fa8-deb9-468a-86f3-63983a7391a9) (ODbL).
- **PyBaMM** (BSD-3-Clause).
