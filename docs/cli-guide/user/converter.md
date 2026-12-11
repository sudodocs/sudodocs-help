---
sidebar_label: "Universal Converter"
---

# Universal Converter in the CLI

*Both modes.*

CLI equivalent of [User Tasks → Universal Doc Converter](../../saas-guide/user/converter.md#build-a-reference-page-from-a-spec) - specifically the **API spec to docs** tool. Not admin-only - available to any doc-team member, matching the underlying dashboard page. The plain format-to-format converter (Markdown ↔ RST ↔ AsciiDoc ↔ HTML ↔ Word) has no CLI equivalent yet.

## Convert a Spec to Docs

> Helm values files are no longer converted in the web Converter. `--type helm` still works here for now but is deprecated; use the [Helm charts commands](helm-charts.md) instead.

```bash
sudodocs convert openapi.yaml --type openapi --target docusaurus
sudodocs convert values.yaml --type helm --target sphinx -o docs/config-reference.rst
```

| Option | Required | Description |
|---|---|---|
| `-t`, `--type` | Yes | Source spec type: `openapi` or `helm`. |
| `--target` | No | Output format: `docusaurus` (Markdown), `sphinx` (reStructuredText), or the raw formats `md` / `rst` / `adoc`. Defaults to `docusaurus`. |
| `-o`, `--output` | No | Local file path to write the result to. Defaults to the input filename with the target's extension. |
| `--ai` | No | Also have the AI write an introduction and the descriptions the file lacks. Each sentence is checked against your file. Uses AI credits on Basic and the trial. Without it the page is built from the file with no AI. |

The page is built from your file by code, with no AI and no credits (see [Build a Reference Page from a Spec](../../saas-guide/user/converter.md#build-a-reference-page-from-a-spec)). The generated document is also saved to your SudoDocs workspace (visible in **AI Generated Specs** history) - the command prints a link to it alongside the local file path. A final check compares the page with your file; if it finds details the file does not support, the command says so in yellow, with what they are. With `--ai` it also reports how many sentences the AI wrote. `sudodocs items list conversions` and `items list api-scans` (and the API's `GET /items/<tool>`) include an `editor` field with the verdict.

## Other Automatable Dashboard Tools

[API Readiness](api-readiness.md) has its own commands (`sudodocs api-scan ...`). One other tool has a Headless API endpoint but no `sudodocs` command wrapping it yet - call the API directly if you need to script it:

* [Mermaid diagrams](../../saas-guide/user/diagrams.md) - `POST /diagram/generate`, `multipart/form-data` (not JSON) with a `description` field and an optional `image_file`.

## Headless API

| Endpoint | Method | Purpose |
|---|---|---|
| `/convert` | POST | `{"source_type", "content", "target_format", "ai_slots"}` → `202 {"job_id"}`. `ai_slots` is optional and false by default. Wrapped by `sudodocs convert`. |
| `/oas/validate` | POST | See above. Not yet wrapped by the CLI. |
| `/diagram/generate` | POST | See above. Not yet wrapped by the CLI. |
| `/jobs/{job_id}` | GET | Poll the status of a job returned by any of the above. |

All POST endpoints except `/diagram/generate` take a JSON body and return `202 {"status": "queued", "job_id": "..."}` immediately; poll `/jobs/{job_id}` until `status` is `completed` or `failed`.
