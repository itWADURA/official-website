# Performance baseline

On 10 December 2026, Lighthouse 13.8.0 was run twice against `https://www.itwadura.com/` using its default mobile simulation. This is a lab measurement, not field data, and results are sensitive to machine, network, cache and test conditions.

| Measure | Result |
| --- | --- |
| Performance | 66/100, then 94/100 |
| Accessibility | 94/100 |
| Best practices | 100/100 |
| SEO | 100/100 |
| First contentful paint | 1.1 s |
| Largest contentful paint | 2.8 s |
| Total blocking time | 3,320 ms, then 120 ms |
| Cumulative layout shift | 0 |

The first report identified unused JavaScript as an opportunity (estimated 73 KiB), but most blocking time was unattributed and the second run was much faster. Do not infer a root cause from the first run; use bundle analysis and repeated comparable runs before changing code. Test interaction and visuals after changes. Automated accessibility scores do not establish compliance.

Next: record repeated mobile and desktop measurements on the homepage and case studies, compare preview and production under the same conditions, examine field data if available, and prioritize verified improvements. Recheck social previews and structured data alongside the canonical URL work.

Additional single-run baselines on the same date:

| Page and preset | Performance | Accessibility | Best practices | SEO | LCP | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Homepage, desktop | 100 | 94 | 100 | 100 | 0.7 s | 10 ms |
| Ciamox case study, mobile | 99 | 100 | 100 | 100 | 2.0 s | 40 ms |

The desktop and case-study results are also single lab runs. Keep the separate mobile homepage results above to show variation, and do not compare them as if they came from the same device profile.
