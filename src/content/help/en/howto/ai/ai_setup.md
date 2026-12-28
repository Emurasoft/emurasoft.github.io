# To Set Up the AI Features

The AI features are off until you turn them on. You need an account with an AI provider, such as Anthropic, Google, or OpenAI, or [an AI model on your own computer](ai_local). {{pro}}

1. If you use the `.msi` or portable version, install the [ChatAI plug-in](https://www.emeditor.com/download-chatai/). The other versions already include the AI features.
2. On the **AI** menu, select **Customize** \> [**AI Options**](../../cmd/ai/customize_ai).
3. Select **Enable AI**, and click **OK**.
4. On the website of the provider, create an API key, and copy it. For the steps, see [To Use Chat with AI Plug-in](../plugin/plugin_chat_with_ai).
5. On the **AI** menu, select [**Chat with AI**](../../cmd/ai/view_chat_ai).
6. Click the ⚙️ button in the sidebar, and select **Settings**.
7. In **AI Connection**, select the **Provider**, and paste the key into the **API key** box.
8. Click **Test Connection**. If the test succeeds, click **OK**.

The provider charges you for what you use. An API key is not the same as a subscription to an app such as ChatGPT or Claude.

Keep your API key secret. If someone else sees it, delete it on the website of the provider, and create a new one.

## To Select the Provider of Each Feature

You enter the API key only once, but each feature has its own provider.

| Feature | Where to select the provider |
| --- | --- |
| [Chat with AI](../plugin/plugin_chat_with_ai) | **AI Connection** in the settings of Chat with AI |
| [AI prompts](../edit/edit_ai_prompt) | **Provider 1** of each prompt on the [**AI Prompts** page](../../dlg/customize/ai_list/index). Without it, v26.5.3 and earlier use OpenAI. |
| [AI-assisted writing](../edit/edit_ai_writing) | **Provider** on the [**AI Options** page](../../dlg/customize/ai/index) |

## If the Connection Test Fails

- Copy the whole key again, without spaces.
- Check on the website of the provider that your account has credit.
- If your network needs a proxy server, see [To Use a Proxy Server](../customize/usage_proxy).

## See Also

- [To Use AI on Your Own Computer](ai_local)
- [To Turn Off the AI Features](ai_off)
