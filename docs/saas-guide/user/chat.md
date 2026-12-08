# Doc Assistant

*In Public docs.*

The Doc Assistant is your global Retrieval-Augmented Generation (RAG) workspace. Query your codebase, draft new topics, enforce style guides, generate release notes, or find documentation gaps.

## Chat History

Your chats are listed under **Chat History** on the left. Only you can see your chats. You can rename, tag (release and writer) or delete each one - see [Tag work with a release and a writer](releases.md#tag-work-with-a-release-and-a-writer).

## Chat Modes

Select a mode to define the AI's behavior:

* **Discuss**: Ask questions about the codebase or documentation. The AI treats code as the source of truth and cites file paths.
* **Author**: Generate net-new documentation based on your prompt and context.
* **Rewrite**: Paste an existing draft and instruct the AI to fix technical gaps and reformat it.
* **Release Note**: Generate a clear release note entry for a bug fix, feature, or known limitation from Jira (or any other technical text description) details based on your internal style guide.
* **Analyze Doc Gaps**: Type a specific feature name to perform a direct comparative analysis between your codebase and published documentation. The AI cross-references both sources to uncover undocumented UI workflows, missing user features, and technical drift (where the docs no longer match the code).

In **Author**, **Rewrite** and **Release Note**, the draft follows your [Roles](../admin/doc-team-roles.md) Technical Writer instructions, and SudoDocs' Editor checks it against your request and the documentation the Assistant found. A blocking issue gets one Writer revision. The reply ends with **Reviewed by SudoDocs' Editor**, or with **The Editor still has open issues with this draft** and a list of them.

On Basic and the trial, questions and drafts use [AI credits](../admin/plans.md#ai-credits-basic-and-the-trial-only); a draft (**Author**, **Rewrite**, **Release Note**) uses more than a question, because SudoDocs writes it and then checks it.

## Multimodal Analysis

You can upload context files directly into the chat interface for the AI to analyze alongside your prompt.

* **Text Documents**: PDF, TXT, MD.
* **Visuals & Media**: JPG, PNG, MP4, MP3.

## Output Formatting

Define the exact syntax the AI uses to generate responses. SudoDocs supports:

* Markdown (`.md`)
* reStructuredText (`.rst`)
* AsciiDoc (`.adoc`)