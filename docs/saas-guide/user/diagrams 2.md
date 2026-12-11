---
title: Diagrams
description: Keep your diagrams in one library (Mermaid, C4 and architecture, PlantUML, BPMN), draw them from a description or a visual builder, and insert them into your pages.
---

# Diagrams

*In Public docs. Team docs adds code checks and drawing from code: see [Team docs](../team/index.md).*

**Diagrams** in the left menu is a library of the diagrams your team uses in its docs: architecture, behaviour, data, process and planning diagrams, kept in one place. The library keeps each diagram's versions, lets you edit it visually, and lets you insert it into any page from [Author mode](author-mode.md).

## The library

Diagrams are shown as cards with a picture, twelve to a page. Filter by **Kind**, **Engine**, **Release** and **Needs attention** (diagrams that do not draw), sort, and search by title. Hover a card for **Copy link**, **Rename**, **Tag** and **Delete**. Tag a diagram with a release and a writer like other work: see [Manage releases](releases.md#tag-work-with-a-release-and-a-writer).

A deleted diagram stays in **Deleted diagrams** for 7 days and can be restored; **Delete now** removes it for good.

## Engines and kinds

A diagram is text, drawn by one of three engines:

| Engine | Kinds | Where it draws |
|---|---|---|
| **Mermaid** | Flowchart, sequence, state, class, entity-relationship, Gantt, mind map, timeline, pie chart, user journey, Git graph, C4 (context, container, component, deployment) and architecture (services and groups) | In the reader's browser, on your published site |
| **PlantUML** | Component, deployment, use case, activity, and any other PlantUML diagram | As a picture, on your published site. PlantUML blocks in reStructuredText and AsciiDoc pages are drawn too. |
| **BPMN** | Business processes (BPMN 2.0), edited on a process canvas | As a picture, on your published site |

## Create a diagram

1. Click **New diagram**.
2. Under **What kind of diagram?**, pick one by purpose: **Architecture**, **Behaviour**, **Data**, **Process**, **Planning**, **PlantUML** or **BPMN**.
3. Under **How to start**, choose:
   - **Blank diagram**: a small starting example of that kind.
   - **Draw from description**: describe it in words, optionally with a **Reference picture**, and click **Generate**. The AI writes the text, checks that it draws with the same engine your site uses, and repairs it when it does not. Your company terms from the [Knowledge Base](../admin/kb-config.md) apply. **Let the tool choose** picks the kind for you.
   - **Import a file**: a Mermaid, PlantUML or BPMN file you already have.
4. Enter a **Title** and click **Create diagram**.

On Basic and the trial, drawing from a description uses [AI credits](../admin/plans.md#ai-credits-basic-and-the-trial-only).

## The editor

Code on one side, a live drawing on the other. Autosave keeps your work and warns you if someone else saved a newer version. Every save is a **version**; open the list and **Restore** an older one (your current text stays as a version). **Undo** and **Redo** are available, and you can download **SVG** or the `.mmd` text. The **AI assistant** changes a diagram from a sentence ("add a retry step") and shows the result before you keep it.

### The visual builder

Flowcharts, sequence, state, class and entity-relationship diagrams can also be edited with **Code | Visual | Split**: a tool rail, clicking steps and links on the drawing, a properties panel and an outline you can use with the keyboard. Gantt charts, mind maps, pie charts, timelines and user journeys have forms. The Mermaid text stays the only source of truth: lines the builder does not understand are kept exactly as you wrote them, every change must still draw or it is refused with the reason, and a diagram the builder cannot model opens in code with a plain message. Git graphs, C4 and architecture diagrams are code only. PlantUML is edited as code with a live drawing; BPMN is edited on the process canvas.

## Use a diagram in a page

In Author mode, open **Tools > Mermaid diagram** (or **Insert > Diagrams**; PlantUML diagrams are inserted from the same tools), **Choose** one from the library and **Insert**. The page gets the Mermaid text plus a comment that remembers which library diagram it came from. When you change the diagram later, **Insert > Diagrams** offers **Update** on the pages that use it. You can also create a diagram in the pop-up and save it to the library in one step.

Diagrams that live only in a page are listed under **Insert > Diagrams** too: rename, tag, preview, copy, download or remove them.

## Reviews

A diagram can be [reviewed](reviews.md) like any item: pick a part of the drawing, comment, @mention, approve.

## From the command line

`sudodocs diagram ...`: see [Capture and diagram commands](../../cli-guide/user/capture-diagrams.md).
