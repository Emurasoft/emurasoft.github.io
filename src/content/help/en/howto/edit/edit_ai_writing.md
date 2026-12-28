# To Write with AI Suggestions

With AI-assisted writing, EmEditor suggests the next words in gray at the cursor while you type. You can accept a suggestion, or keep typing to ignore it.

AI-assisted writing requires EmEditor Professional, and an API key from an AI provider or a model that runs on your own computer.

![A suggestion in gray after the cursor](../../images/howto_ai_writing.webp)

## To Set It Up

1. If you use the desktop installer (MSI) or portable version, install the [ChatAI plug-in](https://www.emeditor.com/download-chatai/). The other versions already include the AI features.
2. On the **AI** menu, select **Customize** \> **AI Options** to open the [**AI Options** page](../../dlg/customize/ai/index), and select **Enable AI**.
3. On the same page, select a **Provider** and a **Model**. A small, fast model works best, because suggestions are most useful when they appear quickly.
4. Click **Chat with AI settings**, and enter your API key.
5. On the **AI** menu, select [**AI-Assisted Writing**](../../cmd/ai/ai_assisted_writing) to turn on suggestions for the current configuration.

## To Accept a Suggestion

| Key | Action |
| --- | --- |
| **Tab** or **End** | Accepts the whole suggestion. |
| **Right Arrow** | Accepts the next character. |
| **Ctrl+Right Arrow** | Accepts the next word. |
| **Ctrl+Space** | Requests a suggestion, or a different one. |
| **Esc** | Dismisses the suggestion. |

Suggestions appear by themselves only at the end of a line. To request one in the middle of a line, press **Ctrl+Space**.

## To See Fewer Suggestions

On the [**AI Assist** page](../../dlg/properties/ai_assist/index) of configuration properties, use one of these options:

- **Show suggestions only with Ctrl+Space** shows nothing until you ask.
- **Show suggestions only when confident** hides the suggestions below the confidence level that you set.
- **Don't show suggestions after any of the following** stops suggestions after certain characters, such as a period.

To choose the language or tone of the suggestions, enter it in **Additional instructions** on the same page.

## What Is Sent to the AI

While AI-assisted writing is on, EmEditor sends the text just before the cursor to the provider you selected each time you pause while typing. The provider may charge you for it. To send less, reduce **Input length** on the **AI Assist** page, or select **Show suggestions only with Ctrl+Space**.

## See Also

- [**AI-Assisted Writing** command](../../cmd/ai/ai_assisted_writing)
- [Chat with AI plug-in](../plugin/plugin_chat_with_ai)
- [To Create an AI Prompt](edit_ai_prompt)
- [To Set Up the AI Features](../ai/ai_setup)
