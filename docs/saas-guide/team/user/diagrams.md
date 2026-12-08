---
title: Diagrams in Team docs
description: Team diagrams checked against code, Used in and Source file, drawing from code, and copying a diagram to Public docs safely.
---

# Diagrams in Team docs

*In Team docs. The library, the engines and the editor work as in Public docs: see [Diagrams](../../user/diagrams.md).*

Team docs has the same diagram library, with Mermaid (including C4 and architecture), PlantUML and BPMN. This page covers what Team docs adds.

## Check a diagram against the code

**Check diagram** in the editor looks up the names in the diagram in a Team code repository you choose (**Code check**). It uses no AI. The diagram gets a tag, also shown and filterable in the library:

| Tag | Meaning |
|---|---|
| **Verified** | At least one name was found and none is missing, as the diagram is now. |
| **Outdated** | A name is missing from the code. |
| **Not verified** | Not checked since it changed. |
| **Not checked** | This kind of diagram names nothing in code. |

Mermaid C4, architecture, sequence, class, state, entity-relationship and flowchart diagrams, and PlantUML, are checked. Gantt, mind map, pie, timeline, journey and Git graph diagrams are not. People, actors and outside systems are not looked up, and in a flowchart only boxes written as code are. A change to the code repository checks its diagrams again. **Suggest fix** proposes changes for what is missing; read them, then **Apply** or **Discard**.

## Used in and Source file

**Used in** lists the documents seen using the diagram. **Source file** shows where its file lives in a repository. In Author, saving a PlantUML file draws its picture again in the same commit.

## Draw from code

In **New diagram**, **Draw from code** draws a diagram from a Team code repository: choose the **Code repository**, an optional **Folder**, and **What to show**.

## Copy to Public docs

A Team diagram can be copied to Public docs, for people who write in both modes, when **Copy to Public docs** is on in [Team settings](../admin/settings.md). Mermaid and BPMN diagrams can be copied.

1. On the diagram's card, choose **Copy to Public docs**.
2. **Internal names** lists the known internal names in it: Team repository names, private addresses and names found in your code. Give each a **New name**, or mark it **May be public**. **Preview names** shows **What will be public**.
3. Click **Copy to Public**.

A diagram holding a key or password cannot be copied until you remove it. The copy drops comments and links. The Team diagram stays unchanged; its card shows **Public copy**, and **Source changed** when it changes later. Then **Review update** offers **Take change** or **Keep as is**. Only known names are listed: read the text yourself.
