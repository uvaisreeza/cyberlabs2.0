# Cyberlab

Student cybersecurity workbench with 119 tool profiles, 10 browser-based exercises, a rule-based learning coach and local report exports. External tools are catalog entries. The exercises use local input and sample data.

## Run locally

From the repository root with Python 3 installed, run:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000/ in a modern browser. No package installation or API key is required.

## Quick check

Open Domain takeover risk and select Run analysis. The sample contains four records with one potential dangling CNAME and one unknown result.

Progress, bookmarks and saved findings stay in the browser for that origin. Export findings before clearing site data.
