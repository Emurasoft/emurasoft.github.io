# EmEditor MCP Servers

MCP (Model Context Protocol) lets AI apps connect to external services. EmEditor provides MCP servers that give AI apps access to EmEditor information.

## EmEditor MCP

The EmEditor MCP server (MCP server name `emeditor`) lets an AI app like Claude control EmEditor. The AI can read, search, and edit documents, open and save files, use CSV tools, and run macros.

The server is built into EmEditor. To start it, go to **Customize** > **AI Options** and turn on **Enable AI** and **Enable MCP Server**. It connects to EmEditor locally instead of over the internet, so EmEditor must be running for the AI app to use its tools. The server uses the standard input/output (stdio) transport, and MCP clients start it with the `emeditor-mcp` command.

## EmEditor Help Pages MCP

The [EmEditor Help Pages MCP server](https://github.com/Emurasoft/emeditor-help-mcp) (MCP server name `emeditor-help-mcp`) provides access to the EmEditor help pages hosted at [help.emeditor.com](https://help.emeditor.com). It has two tools: one for searching for a help page and another for reading a help page.

When you use this MCP server with your AI app, the AI is able to answer EmEditor-related questions more accurately than an internet-wide search tool.

The server is hosted at `https://help.emeditor.com/mcp`. It does not require authentication to connect, and it uses the Streamable HTTP transport protocol.

## Adding this MCP server

Follow the instructions below for your AI app.

### EmEditor Chat with AI

[Chat with AI](../plugin/plugin_chat_with_ai) comes with the EmEditor Help Pages MCP connector built in. You only need to enable the connector to start using it.

1. Open Chat with AI in EmEditor. If Chat with AI is not installed, see [these instructions](../plugin/plugin_chat_with_ai).
2. In Chat with AI, click the **⚙️** button at the top of the sidebar and select **Settings**. Go to the **MCP Connectors** page.
3. Enable **EmEditor Help Pages**. The connector will be available in new chats.

### Claude

1. Open Claude, then go to **Plugins**.
2. Click **Add** > **Add marketplace** and select **Add from a repository**.
3. Enter `Emurasoft/claude-plugin`. Optionally select **Sync automatically**. Click **Sync**.
4. Go back to the **Plugins** list. Click on **EmEditor Help Pages** and click **Finish Setup**. Click **Add** on the **help** connector. Confirm with the default connector settings. Click **Connect** on the **help** connector then click **Done**.

The plugin loads in Claude Code as `emeditor-help-pages@synced` the next time you start a session signed in to the same account.

### Claude Code

1. In your terminal, add the marketplace: `claude plugin marketplace add Emurasoft/claude-plugin`.
2. Install the plugin: `claude plugin install emeditor-help-pages@emurasoft`.
3. Start a new session, or run `/reload-plugins`, and check that the `help` server is connected with `/mcp`.

### ChatGPT

1. Go to **Settings** > **Security and login**.
2. Enable **Developer mode**.
3. Close **Settings** and go to the **Plugins** page.
4. Click **+**, and click **Create app**.
5. Click **Create MCP App**.
6. In **New Plugin**, set these fields and then click **Create**.
   - **Name**: `EmEditor Help Pages`
   - **Connection**: `https://help.emeditor.com/mcp`
   - **Authentication**: **No Auth**
   - Acknowledge the disclaimer at the bottom.

### Other apps

For apps that are not listed above, find the instructions for adding an MCP server. When prompted, use these connection details:

- **Name**: `EmEditor Help Pages`
- **Server URL**: `https://help.emeditor.com/mcp`
- **Authentication type**: No authentication
- **Transport protocol**: Streamable HTTP

## Using the MCP server in a chat app

Once the MCP connector is enabled for your app, try asking an EmEditor-related question, for example:

> What is Chat with AI for EmEditor?

While generating a response, the app may show a message indicating that the AI is using the EmEditor Help Pages connector to retrieve information. The response should include accurate, up-to-date information on the topic, sourced directly from the help pages.
