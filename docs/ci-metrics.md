\# CI Metrics Automation



This project uses GitHub Actions to automatically collect:



1\. Lines of Code (LOC) added per commit

2\. Lighthouse Performance Metrics (P90 / P99 latency)

3\. Jellyfish Code Efficiency Score



\## Where results go



All reports are uploaded as GitHub Actions artifacts:

\- metrics-reports/loc.txt

\- metrics-reports/latency.json

\- metrics-reports/jellyfish.txt



\## When they run



On every push to:

\- main

\- develop



\## Why this matters



This helps track:

\- Code growth

\- Performance regressions

\- Maintainability trends



