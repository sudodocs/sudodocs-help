# Doc Assistant

*In Public docs. Team docs: [Doc Assistant in Team docs](../team/user/captures-and-tools.md#doc-assistant).*

The Doc Assistant is your global Retrieval-Augmented Generation (RAG) workspace. Query your codebase, draft new topics, enforce style guides, generate release notes, or find documentation gaps.

Open it from **Tools > Doc Assistant**, or click **Ask** in the top bar of any page.

## Chat History

Your chats are listed under **Chat History** on the left. A chat is saved as soon as you send its first message, so nothing is lost if you leave the page. Only you can see your chats. You can rename, tag (release and writer) or delete each one - see [Tag work with a release and a writer](releases.md#tag-work-with-a-release-and-a-writer).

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

**Scanned pages and pictures are read first.** SudoDocs reads the text of a scanned PDF page or a picture with its own text recognition (OCR) before the AI sees it, and the AI works from that text. If your AI model reads pictures, it also gets the picture itself, for layout and diagrams. If your model does not read pictures, it gets only the text that was read, and the reply says the picture itself was not seen. A page that was poorly read is marked so. Video and audio need a model that reads them.

## Output Formatting

Define the exact syntax the AI uses to generate responses. SudoDocs supports:

* Markdown (`.md`)
* reStructuredText (`.rst`)
* AsciiDoc (`.adoc`)