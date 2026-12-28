# To Use AI on Your Own Computer

You can use the AI features with a model that runs on your computer in [LM Studio](https://lmstudio.ai/). You do not need an API key, there is no usage fee, and your text is not sent to an AI provider. {{pro}}

A model on your computer is good for short and simple tasks. It makes more mistakes than the large models of the providers, and its speed depends on your computer.

## To Prepare LM Studio

1. Download LM Studio from [lmstudio.ai](https://lmstudio.ai/), and install it.
2. In **Discover**, download a model. Start with a small model of 4 to 9 billion parameters (4B to 9B).
3. Load the model.
4. In **Developer**, start the server.
5. Open **Settings** next to the switch, and turn on **Enable CORS**. EmEditor cannot connect without it.

## To Connect Chat with AI

1. [Turn on the AI features](ai_setup), and open [**Chat with AI**](../../cmd/ai/view_chat_ai) on the **AI** menu.
2. Click the ⚙️ button in the sidebar, and select **Settings**.
3. In **AI Connection**, select **LM Studio/OpenAI compatible** as the **Provider**. Leave the **API key** box empty.
4. In **AI Parameters**, select your model in **Model**. If it is not in the list, check that **Enable CORS** is on, or select **Other**, and type the name.
5. In **AI Connection**, click **Test Connection**.

You cannot use web search and file upload with this provider.

## To Connect the Other Features

These features have their own provider settings. If you do not change them, they can send your text to another provider.

- **AI prompts:** On the [**AI Prompts** page](../../dlg/customize/ai_list/index), select all the prompts that you use, select **Provider 1**, and select **LM Studio/OpenAI compatible**.
- **AI-assisted writing:** On the [**AI Options** page](../../dlg/customize/ai/index), select **LM Studio/OpenAI compatible** in **Provider**, and your model in **Model**. Use a small model that does not think before it answers. Other models are too slow for suggestions.

## After You Restart Your Computer

Load the model in LM Studio again before you use it in EmEditor.

## See Also

- [To Set Up the AI Features](ai_setup)
- [To Use Chat with AI Plug-in](../plugin/plugin_chat_with_ai)
- [To Write with AI Suggestions](../edit/edit_ai_writing)
