---
title: Where SudoDocs uses AI, and what checks it
description: Every SudoDocs feature sorted by how much it relies on AI, and which checks run in code rather than in a model.
---

# Where SudoDocs uses AI, and what checks it

*Both modes.*

Not every SudoDocs feature uses AI, and where AI is used, it is not left on its own. This page sorts every feature into one of three groups, so you can see what is repeatable, what is checked by code, and what still needs your judgment.

## The three groups

| Group | What it means |
|---|---|
| **Deterministic** | No AI model is involved. The same input gives the same result, every time, at no AI cost. |
| **AI with checks in code** | A model writes or judges something, but the result is kept only if rules written in ordinary code pass. A claim with no evidence, a sentence with an invented name or number, or text that holds a secret is dropped or marked "Can't tell". The model is not asked to mark its own work. |
| **AI-led** | A model writes the result. Code decides who may run it, what goes in, what it costs and that nothing is applied without you. Whether the content is right is judged by a second AI pass, by you, or both. |

If an AI review step cannot read its own answer, the work is shown as "not reviewed", never as approved. No feature relies on a model alone with nothing around it. The AI-led group has the fewest guards, and each row says what they are.

## Which AI runs

* **Public, Team and Professional plans, and on-premises installations**, run every AI feature on **your own provider and key**. If none is connected, the feature stops and asks you to connect one. It never falls back to a SudoDocs key. See [AI provider](llm-provider.md).
* **Basic and the trial** use SudoDocs' AI through [AI credits](plans.md#ai-credits-basic-and-the-trial-only).

## Features that need no AI

| Feature | What decides the result |
|---|---|
| Build and hosting of docs sites | Your repository and its tool's own rules. |
| Design, skins, navigation | Your settings. |
| Custom domains, protected docs, SSO, SAML, SCIM | Your settings and the identity provider's answer. |
| Analytics | Counted page views. |
| Validate before publishing | Fixed checks. Exact fixes are computed, shown as a difference, and sent only as a pull request you open. |
| Site health scores, badge and monitoring | Fixed readability and retrieval checks on the pages as they are. |
| API spec checking, comparison and drift | A standard linter ruleset and a structural comparison of the specs. |
| Helm chart scan and checks | The chart's own files. |
| Reviews: comments, invitations, verdicts | People. |
| Release dashboard, Triage, Changelog page | Your releases and your sources. |
| AsyncAPI and OpenRPC reference pages, code samples | Read from the file. |
| Weekly docs health report | The site's health checks. |
| Team docs: flagging requirements that cannot be tested | Fixed rules on the wording. |
| Capture: recording, screenshot editor, redaction, text reading from images | Your clicks and a local text reader. |
| Diagram visual builder, library and rendering | Your edits and the diagram engine. |
| Slack, Jira and GitHub connections, pull request sync | The services' own events. |
| Universal Converter: converting between Markdown, reStructuredText, AsciiDoc, HTML and Word | A standard document converter (Pandoc). The same input gives the same output. Nothing is saved. |
| Universal Converter: reference page from an OpenAPI or Helm file | The page is computed from the file: operations, parameters, fields, responses and defaults are read, not written. A final check compares the page with the file. |
| Team docs: checking a document against code | Names, routes, settings and files the document mentions are looked up in the code. Each gets a verdict with the file and line. |
| Team docs: drift and pull request status | The same lookups, run again when the code or repository changes. A pull request gets a status; "Can't tell" never fails it. |
| Team docs: requirement tracing and the Impact view | The ids and names written in documents and code. |
| Team docs: planning documents for a piece of code | The code's folder and file names only. |
| Team docs: publishing to Confluence or SharePoint, Word export | A fixed conversion. Anything that cannot be converted is kept as text and listed. A key or password stops it. |
| Team docs: access and modes | Roles and settings. |
| Plans, billing, licences, on-premises licence checks | Your plan. |
| CLI and API | The same rules as the web app. |

## Features with AI and checks in code

| Feature | What the AI does | What code checks |
|---|---|---|
| Team docs: checking behaviour a document describes | Finds statements about behaviour, picks the code to look at, and judges each statement. | A verdict of Confirmed or Contradicted is kept only if the line of code the model quotes is really in a file it was shown, and is not a comment. Anything else becomes "Can't tell". Statements are kept only if the document really says them. Files with secrets are never shown. |
| Team docs: Suggest an update and Add to document | Rewrites the paragraph of a failing statement, or adds a short passage. | Only the paragraph in question or the added passage can change. No headings, links or HTML are added. Nothing holding a secret goes in or comes out. A person reads it in the document's change. |
| Team docs: drafting | Writes documents from the code and your notes. | Every file is scanned for secrets before the model sees it, and a draft line holding one is removed. Nothing you wrote is replaced. The AI never approves. You can run a verification on the result. |
| Start from code | Writes pages from a repository that has none. | Fact, name, number and exposure checks run in code before the Editor and before at most one rewrite. What a person must look at is listed per page. |
| Docflows: drafts and edits | Writes and edits pages from a code change; the Editor reviews. | Changes are made as targeted edits. Past entries of a version-history page are restored if the model changes them. Names in code format that appear nowhere in the sources are flagged for the Editor. The Editor's approval comes from its blocking comments, not from the model saying "approved". A name in a draft that appears nowhere in the change, your notes or the code is a blocking comment made by code, so the draft is not approved. If the Editor's answer cannot be read, the draft is shown as not reviewed. |
| Cross-references for new pages | Chooses the words that should link to another page. | The words must be on the page, outside headings, code and existing links. The target must be another page in the set. You apply each link. |
| Ask AI on a published site | Answers a reader's question. | The answer comes only from the site's own pages. With no matching page the model is not called and nothing is charged. The links shown come from the site's page list, not from the model. If the pages do not answer, it says so. |
| Home page, Draft with AI | Writes the words of the hero, headings and steps. | Layout, pages and links come from your site and cannot be invented. Each text is checked for length, markup, addresses and numbers that are not on your site. One that fails keeps your wording. |
| Validate and Site health: AI fixes | Writes one short sentence for a missing description. | It sees only the flagged text. The sentence is kept only if every number and name in it is already in the source, the length fits and it has no markup. The fix is a pull request you open. |
| Helm chart descriptions | Writes a comment for values that have none. | The same source check as above. Only comment lines are added, never a value, key or type. |
| Universal Converter: optional introductions and missing descriptions | Writes one sentence for the page, each group and each item with no description in the file. Off by default. | Each sentence may only use names and numbers from that part of the file, with a length limit and no markup. A sentence that fails is dropped and the plain text stays. Every sentence is listed beside the page. |
| Author mode: AI assist on a selection | Rewrites, tightens or fixes a selection. | Code compares the result with the original: code blocks, front matter, link targets, backticked code, components and directives must be unchanged, or the rewrite is sent back once and then not offered. New numbers, new names and a big change in length are shown as a warning. Nothing is applied until you accept it. |
| Self review | Reviews pages through the lenses you tick. | A free deterministic check runs first. The AI result is comments, never approval. A suggested rewrite that breaks a code block, link or component is not offered; the comment stays. Nothing is sent to GitHub. |
| Doc Assistant: questions about your docs | Answers from your knowledge base and docs. | The answer must come with quotes copied from the passages found. Code looks each quote up word for word; a quote that is not there is left out, and an answer with no verified quote is replaced by "I could not find this in your docs". |
| Diagram generation from text or an image | Draws a diagram. | Mermaid's own parser reads the result. A syntax error is sent back once; a diagram that still fails is shown with a warning and costs no credits. Names in the diagram that are not in your description are listed as a warning. You edit it in the visual builder. |
| Smart screenshots and walkthrough captions | Writes captions and finds personal data that patterns cannot. | Code reads the words on the screenshot first and marks emails, keys, card and phone numbers. A quoted label in a caption stays only if it is on the screen. Personal data is replaced with demo values before the shot. |
| API Readiness: AI fix | Rewrites the parts of a spec that the linter flagged. | The fixed file must keep every key, value and reference of the original; only wording and missing operation ids may change, or the fix is thrown away after one retry. The fixed spec is linted again and the before and after counts are shown. |

| Weekly reader feedback report | Groups written comments into themes and suggests a change for each. | A theme is kept only if it points at comments and pages that exist. Comments are treated as data. It never edits your docs. |
| Match my existing docs (Guided setup) | Reads a few pages of your docs repository and describes their style. | Used only as style advice; your Knowledge Base rules come first, and drafts are still checked against the code. |

## AI-led features

| Feature | What the AI does | What surrounds it |
|---|---|---|
| Doc Assistant: drafting and rewriting | Writes pages from your request and your docs. | The Editor reviews the draft and open issues are listed. The content is not verified against a source. |
| @Editor, @Writer and @IA in reviews | Answers on what a comment points at. | Only people who can edit can call a role. The comment is treated as data. The AI never approves or applies anything, and its answer is labelled as AI. |

Search uses embeddings from your own provider to rank pages. It finds text; it does not write any.

## Counts

* **26 of 47** feature areas need no AI.
* **19** use AI with checks in code.
* **2** are AI-led (Doc Assistant drafting, and the review roles).

## Why this is more than a chat with an AI

A chat with one AI agent can write a page. What it cannot do alone is hold its own output to rules it cannot argue with. In SudoDocs those rules run outside the model:

* **Evidence has to exist.** A verdict about your code stands only when the line the model quotes is in the file. A model that is wrong, or makes something up, gets "Can't tell".
* **Secrets stay out.** Files with keys or passwords are not shown to a model, and output that holds one is dropped.
* **Changes are small and reviewable.** The AI may change one paragraph or one comment line, not a whole file. It never approves, merges or publishes.
* **Checks keep running.** Checking documents against code is repeated when the code changes, with no AI cost and without anyone remembering to ask. A pull request can be held until a document that contradicts it is fixed.
* **Every AI result says how it was made.** A converter page or API Readiness fix written with AI shows the model, the date and the version of the checks that ran on it. An AI answer can differ from one run to the next, which is why the checks above run in code and not in the model.
* **Your boundaries hold.** Your organization's data is separate from every other organization's. Jobs re-check who may run them. Your own key is used, and your content goes only to the provider you chose.
* **Most of the product needs no AI.** Publishing, validation, health scoring, API comparison, access, billing and integrations give the same answer every time.

Where a feature is AI-led, its guards are the surrounding workflow: your approval, your style rules, your provider. For those features SudoDocs adds structure and review. It does not add proof that the text is right.
