# To use Chat with AI plug-in

## Installation

In EmEditor for Mac, Chat with AI is built in, and no installation is needed. The PowerShell tool is not available in EmEditor for Mac.

Chat with AI is included with the Microsoft Store, `.appinstaller`, and `.msix` versions of EmEditor, so no separate installation is required. If you use the `.msi` or portable version, follow the installation steps below.

The **Chat with AI** feature is provided by the **ChatAI** plug-in.

### EmEditor .msi installer
1. Download the installer from [ChatAI plug-in downloads](https://www.emeditor.com/download-chatai/).
2. Run the downloaded installer.
3. Open EmEditor and go to **Customize** > **AI Options**. Check **Enable AI**.

### Portable
1. Download the zip archive from [ChatAI plug-in downloads](https://www.emeditor.com/download-chatai/).
2. Unzip the `ChatAI.dll` file to the `PlugIns` folder in your EmEditor folder.
3. Navigate to [**Customize Plug-ins**](../../cmd/tools/customize_plug_ins) in EmEditor and **Add** the `ChatAI.dll` file.
4. Open EmEditor and go to **Customize** > **AI Options**. Check **Enable AI**.

## API Key
To start using Chat with AI, create and copy an API key from one of these AI providers.

### Anthropic
1. Log into Claude Console and visit the [API keys page](https://platform.claude.com/settings/keys).
2. Click **Create key**. Add a name for the key.
3. Copy the API key.

### Deepseek
1. Log into your Deepseek account and visit the [API keys page](https://platform.deepseek.com/api_keys).
2. Click **Create new API key**. Add a name for the key.
3. Copy the API key.

### Google
1. Log into your Google AI Studio account and visit the [API keys page](https://aistudio.google.com/u/1/apikey).
2. Click **+ Create API Key**.
3. If prompted, select an existing Google Cloud project to create the API key.
4. Copy the API key.

### OpenAI
1. Log into your OpenAI account and visit the [API keys page](https://platform.openai.com/api-keys).
2. Click **Create a new secret key**. Optionally, add a name and select any project.
3. Select **All** permissions, or select **Restricted** and add the required permissions below. The required resources may change in the future as new features are added:
   - **Model capabilities**: **Write**
   - **Responses API**: **Write**
   - All other resources: **None**
4. Copy the generated API key.

## Setup
1. After **ChatAI** is installed, the **AI** menu should appear in the main menu. Open the **AI** menu and select **Chat with AI**.
2. In the **Chat with AI** app, click the ⚙️ button in the sidebar and select **Settings**.
3. Select the **Provider** of your choice.
4. Paste your API key into the **API key** field.

## Chat panel
- Type your question or prompt in the input box at the bottom and press Enter or click **&#8593;** to send.
- Your message appears on the right; the AI’s response will appear just below it shortly. Prompts and responses remain in the conversation for context-aware replies.
- Hover over any message to see buttons for:
  - **Copy to clipboard**: Copies the message to clipboard
  - **Copy to New Document**: Opens a new document and inserts the text.
  - **Edit message**: Make revisions to the message.
  - **Regenerate response**: Requests a new reply based on the same prompt. Useful if you would like a different phrasing.
- Click the **⋯** button or right-click on any message for additional options:
  - **Copy to Editor**: Inserts the text at the cursor position in the editor.
  - **Message Info**: Displays details about this message.

## Chat input
- Enter your prompts in the input box at the bottom of the chat panel.
- Click the **Upload file** button to upload a file.
  - This feature is only available for Google and OpenAI. File search incurs extra costs.
  - Click **Browse** to select a supported file using the file browser dialog.
  - When a file is uploaded, Chat with AI creates both the file and a vector store resource. The file can then be referenced during your chat conversations.
  - Uploaded files are listed below the input field. Click a file to remove it, or right-click for additional options.
  - Referencing uploaded files typically consumes fewer tokens than copying and pasting file contents directly into the chat.
- Click the **AI model name** to change per-chat settings.
  - Changes made here are applied only to the current chat session. To adjust global settings, use the **Settings** button in the sidebar.
- Click the 🔨 (**Tools**) button to view settings for tool calling. These EmEditor tools allow the AI to read or modify your document.
  - Using tools will incur additional token costs.
- Click the 🔌 (**MCP**) button to open the MCP connector settings. MCP connectors are explained in a separate section.

## Sidebar
- Conversations are listed in the sidebar. Click on **+ New chat** to create a new chat that contains a different conversation. Responses in a chat will use the context of messages in that chat conversation only.
- Click on **&#8230;** on any entry for these options:
  - **Delete Chat**: Clears all messages in that chat.
  - **Copy to New Document**: Copies all messages in the conversation to a new document.
- You can hide the sidebar with the **Close sidebar** button.

## Search
* Click the 🔍 button in the sidebar to search for chat messages.
* Enter a keyword in the search box to display matching messages.
* In the results list, select a message to jump directly to its location in the chat panel.

## Settings
- You can change AI connection and user interface settings by clicking the ⚙️ button in the sidebar and selecting **Settings**.
- **AI Connection**
  - Configure how the app connects to an AI service.
  - Clicking on **Test Connection** checks that the settings are correct for the provider by sending a small AI request.
- **AI Parameters**
  - Adjust parameters for AI generation.
  - Chat completion and reasoning models are supported.
  - Read the providers' documentation for more details about each setting.
    - [Anthropic](https://platform.claude.com/docs/en/api/typescript/messages/create)
    - [Deepseek](https://api-docs.deepseek.com/api/create-chat-completion)
    - [Google](https://ai.google.dev/api/generate-content)
    - [OpenAI](https://platform.openai.com/docs/api-reference/chat/create)
- **Files**
  - These options for the OpenAI file search feature control the expiration of files and vector stores.
- **MCP Connectors**
  - MCP connectors are used to connect to external services. MCP is explained in a separate section.
- **Tool Calling**
  - These EmEditor tools can be made accessible to the AI to read or modify your document.
  - Tool calling can be enabled from the chat input by clicking on the **Tools** button.
  - **Auto mode** runs tool calls that would normally ask for confirmation. Risky calls still ask you first, and harmful ones are blocked. It is off by default, and it uses extra tokens. It requires EmEditor v26.5 or later.
  - **Deferred loading** loads the definitions of the MCP tools only when the AI needs them. This saves tokens when many tools are available. It is on by default.
- **Debug Log Options**
  - The debug log helps diagnose technical issues with the app.
- **Reset Settings**
  - Deletes all chats or resets all settings to default.
- **Update**
  - Allows you to manually update the app.
- **User Interface**
  - These settings customize the Chat with AI interface.

## Uploaded Files
- To view uploaded files and vector stores, click the ⚙️ button in the sidebar and select **Uploaded Files**.
- The dialog displays all files and vector stores associated with your account or organization. For each vector store, the associated chat and current status are also shown.
  - Expired vector stores do not incur storage costs.
- You can select and delete files or vector stores from your account or organization.

## Import and Export Chat
- You can export your chat conversations to a file. This file can be imported to restore the conversations.

## LM Studio setup instructions
The LM Studio integration requires initial setup. Follow these steps to set up LM Studio.

1. Download and install LM studio from [lmstudio.ai](https://lmstudio.ai/).
2. In LM Studio, go to the **Discover** tab to download a model.
    - `qwen3-vl-8b` is a good model to try, as it can run on most computers.
    - Attempting to load a model unsupported by your system may result in an error.
3. At the top of the LM Studio window, load the model that you downloaded.
4. Go to the **Developer** tab. Click on the switch on the top left to start the server. It should now say "Status: Running".
5. Open the **Settings** next to the switch. **Enable CORS**.
6. Open **Chat with AI** and open **Settings**.
7. In the **AI Connection** page, set the **Provider** to "LM Studio/OpenAI compatible". Leave the **API key** field empty.
8. Go to the **AI Parameters** page. Under **Model**, select the model you downloaded.
   - If it is not listed, verify that CORS is enabled in LM Studio. You can manually enter the model name by selecting "Other".
9. Go back to **AI Connection**, and click **Test Connection** to ensure that it can connect to LM Studio.

- Each time you restart your computer, the LM Studio service starts automatically. However, you’ll need to manually load a model before you can use it in Chat with AI.

## MCP connectors

MCP (Model Context Protocol) lets AI connect to external services. In the **MCP Connectors** settings page, you can toggle the switch next to a connector to enable or disable it. On a Mac, MCP connectors require EmEditor for Mac v26.5.2 or later.

- Click **+ Add MCP Connector** to connect to a new MCP server.
  1. First, paste your MCP server configuration JSON into the text box. This is an example of a configuration JSON:
     ```json
     {
       "mcpServers": {
         "cloudflare-api": {
           "url": "https://mcp.cloudflare.com/mcp"
         }
       }
     }
     ```
    - HTTP and STDIO servers are supported. SSE connections are not supported.
    - For an HTTP server, you can include custom headers in the configuration. OAuth 2.0 authentication is also supported.
    - A STDIO server runs on your computer as a local command such as `npx` or `uvx`. It requires EmEditor v26.5 or later. Specify `command` and `args` instead of `url`:
      ```json
      {
        "mcpServers": {
          "my-server": {
            "command": "npx",
            "args": ["-y", "my-mcp-server"]
          }
        }
      }
      ```
    - EmEditor for Mac shows the command of a STDIO server and asks before it runs the program for the first time. It may also ask you to save a helper script, which it needs to run local programs. {{mac}}
    - You can also paste the MCP configuration in the form of a Claude CLI command, such as:
      ```
        claude mcp add --transport http stripe https://mcp.stripe.com/
      ```

  2. If the server requires OAuth authentication, you will be prompted to sign into the service using your web browser.
  3. Enter a name for the MCP connector. Once the connector is added, it will be available to use in a new chat.

## EmEditor Help Pages MCP for other apps

Chat with AI can use the EmEditor Help Pages MCP connector to access the EmEditor help pages, providing more accurate, up-to-date answers about EmEditor than web search tools. While Chat with AI comes with this MCP connector built in, you can connect to it from other apps. See the [EmEditor Help Pages MCP](https://github.com/Emurasoft/emeditor-help-mcp) project for more info.

## Disabling AI features

See [Are AI features available in EmEditor?](https://www.emeditor.com/faq/installation-faq/are-ai-features-enabled-in-emeditor/).
