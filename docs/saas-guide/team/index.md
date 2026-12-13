---
title: Team docs
description: Team docs keeps your engineering documents (designs, runbooks, specs, architecture) private to your organization and checks them against your code.
---

# Team docs

*In Team docs. For the documentation you publish to the world, see [Public docs](../publish/index.md).*

Team docs is for the documents your engineering teams write for each other: designs, decision records, runbooks, architecture overviews, API and event specs. They stay private to your organization. SudoDocs checks them against your code, tells you when the code moves on without them, and publishes them where your company reads, such as Confluence or SharePoint.

## Public docs and Team docs

SudoDocs has two modes. Most tools exist in both, and each mode keeps its own work.

| | **Public docs** | **Team docs** |
|---|---|---|
| **For** | Product documentation your customers read | Engineering documents your teams read |
| **Who can read** | Anyone, or the readers you allow on a [protected site](../publish/protected-docs.md) | Only people in your organization with Team docs access |
| **Published to** | A hosted docs site on `sudodocs.app` or your own domain | Confluence or SharePoint, or downloads |
| **Checked against** | Links, API specs and your style rules | Your code: names, routes and behaviour |
| **Plan** | Public or Professional | Team or Professional |

## Switch modes

When you have access to both modes, the top of the left menu shows two buttons: **Team docs** and **Public docs**. Click one to switch. The left menu, Home and every list change to that mode. Nothing from one mode shows in the other.

An administrator decides who gets each mode, and at which level: see [Users](../admin/users.md). A person with no access to Team docs does not see the switch.

## Move work between modes

A document, diagram, capture, chat, API spec or Helm chart can move from one mode to the other with **Change mode**. Moving something out of Public docs takes it off every published site at once. See [Change mode](user/change-mode.md).

## Where to start

- New to SudoDocs: [Guided setup](../user/guided-setup.md).
- Administrators: [Admin Tasks in Team docs](admin/index.md).
- Everyone else: [User Tasks in Team docs](user/index.md).
