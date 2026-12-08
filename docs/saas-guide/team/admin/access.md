---
title: Give people access to Team docs
description: Choose, per person, whether they are a Writer, a Reviewer or have no access in Team docs and in Public docs.
---

# Give people access to Team docs

*Both modes, set once. For administrators.*

Each person has a level in each mode: **Writer**, **Reviewer** or **None**. The two are separate: someone can write Public docs and only review in Team docs, or work in Team docs alone. A person with no access to a mode does not see it, and does not see the mode switch.

| Level | What they can do |
|---|---|
| **Writer** | Create and edit documents, run checks, decide in Triage, publish. Writers create new documents only if **Writers create documents** is on in [Team settings](settings.md). |
| **Reviewer** | Read, comment and approve. Reviewers need no seat. |
| **None** | Nothing in that mode. |

System Administrators can open every mode.

## Set a person's levels

1. Open **Admin > Users**, **Team** tab.
2. Tick one or more people and click **Change access**.
3. For **Team docs** and **Public docs**, choose **Writer**, **Reviewer**, **None** or **Keep as is**.
4. Click **Save**. It applies to everyone you ticked.

## Invite someone

**Invite** asks for the email and a level for each mode. Choose Reviewer or Writer in at least one mode. The invitation link works for 14 days.

## People waiting for access

Someone who has joined your organization but has no level in either mode yet sees **Waiting for access** and cannot open either mode. Admin shows how many people are waiting, with **Give access**.

## Delivery roles are not access levels

A person's delivery role (Solution Architect, QA Engineer and so on, set in [Roles](roles.md)) only suggests owners and reviewers. It never changes what they may do.
