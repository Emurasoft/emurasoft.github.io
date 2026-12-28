# To Create an AI Prompt

If you ask an AI the same thing often, such as to translate or to correct a text, save the question as a prompt. You can then run it from the **AI** menu. {{pro}}

You need an [API key or a model on your own computer](../plugin/plugin_chat_with_ai).

1. On the **AI** menu, select **Customize**, and select [**AI Prompts**](../../cmd/ai/customize_ai_list).
2. Click **Add**, and type a name, such as "Translate into French".
3. In the **Prompt** box, type the question. To send the selected text with it, click the **\>** button, and select the selected text. This inserts `$(SelText)`.
4. In the **Output** list, select where to show the answer. For example, **Replace Selection** puts the answer in place of the selected text, and **Split and Compare** shows what the AI changed.
5. Click **OK**.

This is an example of a prompt:

```text
Translate this text into French:
$(SelText)
```

## To Run a Prompt

1. Select the text.
2. On the **AI** menu, select the name of the prompt.

To show the prompts as buttons, select [**AI Toolbar**](../../cmd/ai/show_ai_bar) on the **AI** menu.

## To Ask Only Once

On the **AI** menu, select [**New Prompt**](../../cmd/ai/new_prompt), type the question, and click **Ask Now**.

## See Also

- [**AI Prompts** page](../../dlg/customize/ai_list/index)
- [To Write with AI Suggestions](edit_ai_writing)
- [To Use Chat with AI Plug-in](../plugin/plugin_chat_with_ai)
- [To Set Up the AI Features](../ai/ai_setup)
