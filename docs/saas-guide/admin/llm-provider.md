# AI provider

*Both modes.*

:::note[On-premises]
On an on-premises installation there is no SudoDocs AI: connect your provider before using any AI tool. See the [Deployment Guide](../../deployment-guide/install.md#6-connect-your-ai-provider-then-github).
:::

Every paid plan runs its AI on your organization's own provider and key, so your content is only ever sent to the vendor you chose, and the vendor bills you directly. Basic and the trial use SudoDocs' AI through [AI credits](plans.md#ai-credits-basic-and-the-trial-only) and cannot add a provider. Connect your provider first: on a paid plan, AI tools do not run until it is set up.

The **AI provider** page (**Admin > AI provider**) has two independent settings - configuring one does not configure the other:

* **Text Generation**: powers drafting, editing, and all AI-generated content.
* **Embeddings & Search**: powers search, "Chat with Docs," and RAG context retrieval.

## Prerequisites

* A paid plan (Public, Team or Professional), or an on-premises installation.
* System Administrator privileges.
* An API key from your chosen provider(s).

## Text Generation

1. Open **Admin > AI provider**.
2. Under **Text Generation**, choose your **Provider**: Gemini, OpenAI, Claude, DeepSeek, or Custom (for any other OpenAI-compatible endpoint, such as a self-hosted vLLM/Ollama deployment or a third-party router like OpenRouter).
3. **Base URL**: (Custom only) Enter the full base URL of your OpenAI-compatible endpoint.
4. Enter the **Model Name** exactly as your provider identifies it (e.g. `claude-opus-5`, `gpt-5`, `deepseek-chat`). SudoDocs does not restrict this to a fixed list, since model names change frequently - use whatever your provider currently supports.
5. Paste your **API Key**.
6. Click **Save Configuration**.

## Embeddings & Search

1. On the same **Provider** tab, scroll to **Embeddings & Search**.
2. Choose your **Provider**: Gemini, OpenAI, Voyage AI, or Custom (for any other OpenAI-compatible embeddings endpoint).
3. **Base URL**: (Custom only) Enter the full base URL of your endpoint.
4. Enter the **Model Name** (e.g. `voyage-4`, `text-embedding-3-small`, `gemini-embedding-001`).
5. Paste your **API Key**.
6. Click **Save Configuration**.

> **Note**: Claude and DeepSeek aren't offered here - neither provider has an embeddings API. If you want your embeddings on a key other than the platform Gemini key, Voyage AI is worth a look: it's the provider Anthropic itself recommends for embeddings.

## How the two settings interact

* **Save Configuration** tests the key with one small request first. If the test fails, nothing is saved and the page shows the provider's error.
* Configure both settings: text generation and embeddings are separate, and saving one does not set the other.
* If a configured key becomes invalid, rate-limited, or unreachable, the affected job fails with a clear error and never falls back to SudoDocs' own key, so your content never goes to a vendor you did not choose.
* **Configure both settings before connecting your first repository.** Content is embedded for search the moment it's synced, using whatever's configured for Embeddings & Search at that time - repositories synced before you configure it will need to be re-synced afterward to pick up your chosen provider.

## Multi-modal Attachments

Image and video attachments (chat attachments, diagram-from-image, and similar features) are supported across all Text Generation providers. For a Custom endpoint, whether attachments work depends on that specific deployment's own vision support - SudoDocs cannot verify this in advance for a self-hosted or third-party endpoint you configure.

## See Also

* [CLI Tasks → Provider](../../cli-guide/admin/llm-provider.md) - configure BYOK from a script.
