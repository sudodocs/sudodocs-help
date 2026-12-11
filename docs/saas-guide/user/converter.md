# Universal Converter

*Both modes. In Team docs, see also [Converter in Team docs](../team/user/captures-and-tools.md#converter).*

The Universal Converter translates documentation between markup languages, and builds reference pages from an API spec. Open **Converter** in the left menu. A switch at the top chooses the tool: **Convert file** or **Draft from spec**. Both build their result by code; AI is an option only for the introductions and missing descriptions of a reference page.

## Convert Document Formats

Use **Convert file** to translate text between formats without losing structure (tables, headers and lists). Nothing is saved: the result downloads.

1. Choose **Convert file**.
2. Under **Convert from**, select the input format:

   * Markdown (`.md`)
   * reStructuredText (`.rst`)
   * AsciiDoc (`.adoc`)
   * HTML (`.html`)
3. Drop a file on the page, or choose **Paste text instead** and paste your text.
4. Under **Convert to**, select the output format. SudoDocs converts to all the formats above, plus **Word (.docx)**.
5. Click **Convert and download**.

## Build a Reference Page from a Spec

Choose **Draft from spec** to have the **API spec to docs** tool build a reference page from an OpenAPI or Swagger file.

The page is built from your file by SudoDocs itself, not written by an AI model. Every endpoint, parameter, field, response and default on the page is read from the file, so the same file gives the same page every time. It needs no AI provider and uses no credits.

1. Enter a **Document title** (for example, Core API Reference).
2. Drop your spec file on the page. The tool reads **OpenAPI / Swagger** files in YAML or JSON.
3. Optionally switch on **Write introductions and missing descriptions with AI** (see below).
4. Click **Build reference page**.

The page has an overview (version and base URLs), the authentication schemes, and then every endpoint grouped by tag. Each endpoint lists its summary and description exactly as the file has them, a table of parameters, the request body fields (nested fields included), the responses with the fields of a successful response, and the examples the file contains. Where the file has no description, the page says **No description provided.** References to other files are listed at the end as not followed. A file can be up to 5 MB.

> **Helm charts are not converted here any more.** They have their own place under **API Specs > Helm charts**, with checks, AI-written descriptions and a published Helm reference. The tool shows an **Open Helm charts** button where the Helm option used to be.

### Optional: introductions and missing descriptions with AI

With the switch on, an AI model writes one short sentence for the page and for each tag, and for each operation, parameter, field or response that has no description in the file. It follows your [Roles](../admin/doc-team-roles.md) instructions and your style guide. Each sentence is checked in code before it is used: it may only use names and numbers that appear in that part of your file, and it must have the right length and no markup. A sentence that fails the check is dropped, and the plain text stays.

After the page opens, a note above the editor lists every sentence the model wrote, so you can review or remove them. If the AI can't be reached, or nothing passes the check, you still get the full page and the credits are given back.

On Basic and the trial this option uses 5 [AI credits](../admin/plans.md#ai-credits-basic-and-the-trial-only). On a paid plan it uses your own AI provider. If you have not connected one, the page is still built and says the AI text could not be added.

When the page is ready, a final check compares it against your file. If it finds a detail the file does not support, the page says **Some details could not be matched to your file** and lists them. Fix them in the editor and click **Save**; saving clears the notice.

### Edit and Export Generated Specs

Open **History** to see your earlier conversions. Rename, tag (release and writer) or delete them from there - see [Tag work with a release and a writer](releases.md#tag-work-with-a-release-and-a-writer).

1. Click a generated spec to open it in the **Markdown editor**.
2. Make any manual adjustments to the text and click **Save**.
3. To export the finalized reference document, choose the format (Word, RST or AsciiDoc) and click **Download**.
