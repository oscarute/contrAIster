# Privacy policy

contrAIster is an open-source MCP server that runs **on your own computer**. It has no server, account system, analytics or telemetry of its own, and the author does not receive any of your data.

## What it sends, and where

When you ask your AI assistant to cross-check an answer, contrAIster sends the following **only to the AI provider you choose** (or the one configured as default), using **your own API key**:

- the original question,
- the answer to be reviewed,
- the instructions contrAIster adds for the reviewer,
- requests for the list of available models.

Depending on the provider selected, these requests go to one of these endpoints:

| Provider | Endpoint |
|---|---|
| Gemini | `generativelanguage.googleapis.com` |
| Claude (Anthropic) | `api.anthropic.com` |
| OpenAI | `api.openai.com` |
| xAI (Grok) | `api.x.ai` |
| Mistral | `api.mistral.ai` |
| DeepSeek | `api.deepseek.com` |
| Groq | `api.groq.com` |
| Together | `api.together.xyz` |
| Perplexity | `api.perplexity.ai` |
| OpenRouter | `openrouter.ai` |
| Ollama | your own machine (`http://localhost:11434`, or the address you configure) |

Nothing is sent to a provider you have not selected, and no request is made to any other host. What each provider does with your data is governed by that provider's own terms and privacy policy, so review them before sending sensitive content.

## What it stores

- **API keys**: you enter them in your client's settings (for the Claude plugin, in the plugin configuration, where sensitive values are kept by Claude's secure storage; for other clients, in the environment of the MCP server). contrAIster reads them from the environment of its own process and never writes them to disk or sends them anywhere except to the matching provider's API.
- **Preferences**: your preferred provider and model per provider (model names only) are saved in a small JSON file (`config.json`) on your computer. In the Claude plugin it lives in the plugin's data folder; otherwise in `~/.contraister/`, or the path in `CONTRAISTER_CONFIG`. It contains no keys and no conversation content.
- **Conversation content** (questions and answers) is not stored by contrAIster.

## Children

contrAIster is a developer tool and is not directed at people under 18.

## Contact

Questions or concerns: https://github.com/oscarute/contrAIster/issues
