---
title: Document types
description: The document types Team docs knows, their templates, skills and checks, and adding your own.
---

# Document types

*In Team docs. For administrators.*

**Admin > Document types** lists what your teams write: more than fifty types in eight groups (Business, Product, Analysis, Design, Engineering, Quality, Operations and Governance), from business cases and PRDs to HLDs, LLDs, API designs, runbooks and threat models. Filter the list by group.

For each type the list shows who writes it and who reviews it (a [role](roles.md)), and its **Check**:

| Check | What [Verify](../user/verify.md) does with documents of this type |
|---|---|
| **Full check** | Checks the names, routes, settings and behaviour the document states against the code. For a built document, it also lists code in the document's paths that the document does not mention. |
| **Partial** | Checks the names, routes, settings and behaviour the document states against the code. |
| **Traceability** | Checks that each requirement is found in the designs and the code. |
| **No check** | Nothing is checked against code, for example a business case. |

## Change a type

Click **Options** on a type:

- **Download template** and **Upload template** to use your own template; **Reset template** goes back to the built-in one. New documents of the type start from it.
- **Download skill**, **Upload skill** and **Reset skill** for the type's own drafting instructions.
- **Stop using** hides the type from New document; **Use** brings it back.

A type you changed or added is marked **Yours**; a type with no documents is marked **Not used**.

## Add a type

1. Click **New type**.
2. Enter its **Name**, choose its **Group**, and list its **Sections**, one per line. Optional: upload a **Template file**.
3. Click **Add type**.

Use it for a document your team already writes that is not in the list. **Delete type** removes a type you added; documents of that type are not deleted.
