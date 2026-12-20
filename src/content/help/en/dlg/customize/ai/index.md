# AI Options page

The **AI Options** page allows you to customize settings related to AI.

## Enable AI checkbox

Enables the AI features of EmEditor, such as AI-assisted writing, AI prompts, and **Chat with AI**. They require an API key from an AI provider (Anthropic, DeepSeek, Google, OpenAI, or an OpenAI-compatible service), or a local model, for instance, in LM Studio. Enter the API key in the **Chat with AI** settings.

To see suggestions while you type, also set the **Enable AI-assisted writing** checkbox in the [**AI Assist**](../../properties/ai_assist/index) page of each configuration's properties.

## Provider drop-down list box

Selects the provider you want to use for the **AI-assisted writing** feature.

## Model drop-down list box

Specifies the name of the model you want to use for the **AI-assisted writing** feature. You can either select an already defined model name from the list or directly enter an undefined model name. Depending on the model used, the AI's responses may differ, and the usage fees may vary.

## Show additional information on status bar check box

Shows additional information about AI-assisted writing in the status bar.

## Chat with AI settings link

Opens the settings of **Chat with AI**, where you can configure API keys and options.

## Enable MCP Server checkbox

Enables the EmEditor MCP server, which lets AI apps control EmEditor. This option is available only when the **Enable AI** checkbox is checked. See [**EmEditor MCP Servers**](../../../howto/mcp/index) for more information.

## Disable AI (per computer) button

Prohibits all AI related features in EmEditor, including the **AI-assisted writing** feature, **AI** macro, and any other macros using the **fetch** function. This button requires an administrative privilege to proceed. If AI is already disabled for the computer, the button is **Enable AI (per computer)**, which allows the AI related features again.

## Reset button

Resets to default settings.

## Notes

This page is available only when the **ChatAI** plugin is installed and enabled.
