# contrAIster

Get a second opinion on any answer. contrAIster lets Claude cross-check an answer with another AI model: the other model first answers the question independently, without seeing the original answer, and then reviews it, listing where both agree, errors or doubtful claims, important omissions, and a verdict with a confidence level.

## Providers

Gemini, Claude (Anthropic), OpenAI, xAI (Grok), Mistral, DeepSeek, Groq, Together, Perplexity, OpenRouter (hundreds of models with one key) and a local Ollama. You use your own API keys and only need the ones for the providers you want.

## Install

In Claude Code (2.1.275 or later):

```
/plugin install contraister --marketplace oscarute/contrAIster
```

## Use it

1. Open its configuration to enter your API keys. Every field is optional, and keys are stored as sensitive values by Claude.
2. Ask Claude something like "cross-check this answer with Gemini" or "get a second opinion from OpenRouter, model anthropic/claude-sonnet-4.5".
3. The first time you use a provider, Claude asks which model you prefer and remembers it. You can always name a specific model in your request.

Tools: `cross_check`, `list_models`, `get_preferences`, `set_preferred_model`.

## Requirements and where it runs

The server runs locally, so it needs Node.js 18 or later on your computer. It works in Claude Code and in Claude Desktop and Cowork sessions that run on your computer, but not in claude.ai web chat.

## Data and privacy

contrAIster has no server, telemetry or analytics of its own. When you run a cross-check it sends the question, the answer under review and its review instructions only to the provider you select, using your key, and it can request that provider's model list. Possible destinations: generativelanguage.googleapis.com, api.anthropic.com, api.openai.com, api.x.ai, api.mistral.ai, api.deepseek.com, api.groq.com, api.together.xyz, api.perplexity.ai, openrouter.ai, and your own Ollama address (default localhost:11434). Nothing is sent anywhere else. Keys are never written to disk; the only file it writes is a small config.json with your preferred provider and model names, in the plugin's data folder. Each provider's own terms govern the data it receives. Full policy: https://github.com/oscarute/contrAIster/blob/main/PRIVACY.md

Source code and other install options: https://github.com/oscarute/contrAIster
