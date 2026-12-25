# EmEditor MCP Servers

MCP (Model Context Protocol) lets AI apps connect to external services. EmEditor provides MCP servers that give AI apps access to EmEditor and its information.

## EmEditor MCP

The EmEditor MCP server (MCP server name `emeditor`) lets an AI app like Claude control EmEditor. The AI can read, search, and edit documents, open and save files, use CSV tools, and run macros.

The server is built into EmEditor. On Windows, it also requires the **ChatAI** plug-in, which is included with the Microsoft Store, `.appinstaller`, and `.msix` versions of EmEditor. If you use the `.msi` or portable version, [install the plug-in](../plugin/plugin_chat_with_ai) first. EmEditor for Mac does not need the plug-in. To start the server, go to **Customize** > **AI Options** and turn on **Enable AI** and **Enable MCP Server**. It connects to EmEditor locally instead of over the internet. If EmEditor is not running, the AI can open it with the `StartEmEditor` tool; the other tools need EmEditor to be running. The server uses the standard input/output (stdio) transport, and MCP clients start it with the `/mcp` option of EmEditor. See [Command to start the server](#mcp-command). If EmEditor for Windows runs as administrator, the AI app must also run as administrator.

### Command to start the server {#mcp-command}

An AI app starts the EmEditor MCP server by running EmEditor with the [`/mcp` option](../file/file_commandline#commandline-options). `/mcp` must be the first argument, in lowercase.

| EmEditor | Command | Argument |
| --- | --- | --- |
| Microsoft Store, `.appinstaller`, `.msix`, and `.msi` versions | `emeditor.exe` | `/mcp` |
| Portable version | The full path of `EmEditor.exe` in your EmEditor folder | `/mcp` |
| EmEditor for Mac | `/Applications/EmEditor.app/Contents/MacOS/EmEditor` | `/mcp` |

- If the app cannot find `emeditor.exe`, restart the app, or use the full path: `C:\Users\Example\AppData\Local\Microsoft\WindowsApps\emeditor.exe` for the Microsoft Store, `.appinstaller`, and `.msix` versions, or usually `C:\Users\Example\AppData\Local\Programs\EmEditor\EmEditor.exe` for the `.msi` version.
- On a Mac, `/mcp` requires EmEditor for Mac v26.5.1 or later. In v26.5.0, set the command to `/Applications/EmEditor.app/Contents/Helpers/emeditor-mcp` without an argument.
- With `/mcp`, EmEditor does not open a window. It runs `emeditor-mcp`, which connects the AI app to the running EmEditor.

## EmEditor Help Pages MCP

The [EmEditor Help Pages MCP server](https://github.com/Emurasoft/emeditor-help-mcp) (MCP server name `emeditor-help-mcp`) provides access to the EmEditor help pages hosted at [help.emeditor.com](https://help.emeditor.com). It has two tools: one for searching for a help page and another for reading a help page.

When you use this MCP server with your AI app, the AI is able to answer EmEditor-related questions more accurately than an internet-wide search tool. The responses from this MCP server also helps EmEditor MCP write accurate macros.

The server is hosted at `https://help.emeditor.com/mcp`. It does not require authentication to connect, and it uses the Streamable HTTP transport protocol.

## Enabling EmEditor MCP

EmEditor MCP is off by default. Follow these instructions to enable EmEditor MCP before connecting apps to it.

1. On the **AI** menu, select **Customize** > **AI Options**.
2. Turn on **Enable AI** and **Enable MCP Server**.
3. Add the server to your AI app. For the steps for Claude, Claude Code, ChatGPT, and other apps, see [Adding MCP servers](#adding-mcp-servers).

## Adding MCP servers

Follow the instructions below to connect your AI app to EmEditor MCP and EmEditor Help Pages MCP.

### EmEditor Chat with AI

[Chat with AI](../plugin/plugin_chat_with_ai) comes with the EmEditor and EmEditor Help Pages MCP connectors built in. You only need to enable the connectors to start using them. The **EmEditor** connector is the local server that controls the editor, and the **EmEditor Help Pages** connector provides the help pages.

1. Open Chat with AI in EmEditor. If Chat with AI is not installed, see [these instructions](../plugin/plugin_chat_with_ai).
2. In Chat with AI, click the **⚙️** button at the top of the sidebar and select **Settings**. Go to the **MCP Connectors** page.
3. Enable **EmEditor** and **EmEditor Help Pages**. The connectors will be available in new chats.

### Claude

1. Open Claude, then go to **Plugins**.
2. Click **Add** > **Add marketplace** and select **Add from a repository**.
3. Enter `Emurasoft/claude-plugin`. Optionally select **Sync automatically**. Click **Sync**.
4. Go back to the **Plugins** list. Click on **EmEditor** and click **Add**. This installs the EmEditor MCP server.
5. Click on **EmEditor Help Pages** and click **Finish Setup**. Click **Add** on the **help** connector. Confirm with the default connector settings. Click **Connect** on the **help** connector then click **Done**.

The plugins load in Claude Code as `emeditor-mcp@synced` and `emeditor-help-pages@synced` the next time you start a session signed in to the same account.

The EmEditor MCP server requires **Enable MCP Server** to be turned on in EmEditor. If EmEditor is not running, ask the AI to open it. If EmEditor runs as administrator, Claude must also run as administrator.

### Claude Code

1. In your terminal, add the marketplace:

```
claude plugin marketplace add Emurasoft/claude-plugin
```

2. Install the plugins:

```
claude plugin install emeditor-mcp@emurasoft
claude plugin install emeditor-help-pages@emurasoft
```

3. Start a new session, or run `/reload-plugins`, and check that the `emeditor` and `help` servers are connected with `/mcp`.

The EmEditor MCP server requires **Enable MCP Server** to be turned on in EmEditor. If EmEditor is not running, ask the AI to open it. If EmEditor runs as administrator, Claude Code must also run as administrator.

### ChatGPT

The ChatGPT desktop app can start the local EmEditor MCP server. ChatGPT on the web can only run EmEditor Help Pages MCP, not EmEditor MCP.

1. Open the ChatGPT desktop app and go to **Edit** > **Settings** > **Plugins**.
2. Click **Add** > **Add MCP server**. Set **Name** to `EmEditor`, select **STDIO**, and set the command and the argument (`/mcp`) as described in [Command to start the server](#mcp-command). Click **Save**.
3. Click **Add server** again. Set **Name** to `EmEditor Help Pages`, select **Streamable HTTP**, and set **URL** to `https://help.emeditor.com/mcp`. Click **Save**.
4. Click **Restart**.
5. Type `/mcp` in the composer and check that the EmEditor and EmEditor Help Pages servers are connected.

### Other apps

For apps that are not listed above, find the instructions for adding an MCP server. When prompted, use these connection details.

For the EmEditor Help Pages MCP server:

- **Name**: `EmEditor Help Pages`
- **Server URL**: `https://help.emeditor.com/mcp`
- **Authentication type**: No authentication
- **Transport protocol**: Streamable HTTP

For the EmEditor MCP server:

- **Name**: `EmEditor`
- **Command**: See [Command to start the server](#mcp-command).
- **Argument**: `/mcp`
- **Transport protocol**: stdio

The EmEditor MCP server requires **Enable MCP Server** to be turned on in EmEditor. If EmEditor is not running, ask the AI to open it. On Windows, the app must run at the same elevation as EmEditor. On a Mac, the server can open only the files and folders that EmEditor may use; see [Files, Folders, and Permissions on a Mac](../mac/mac_files_permissions).

## Using the MCP server in a chat app

Once the MCP connector is enabled for your app, try asking an EmEditor-related question, for example:

> What is Chat with AI for EmEditor?

While generating a response, the app may show a message indicating that the AI is using the EmEditor Help Pages connector to retrieve information. The response should include accurate, up-to-date information on the topic, sourced directly from the help pages.

## Security for EmEditor MCP

EmEditor MCP takes several measures to ensure only authorized connections are made.

When the AI app runs EmEditor with the `/mcp` option, EmEditor starts `emeditor-mcp`, which is a shim. The AI app makes an MCP connection to the shim, and the shim connects to the running EmEditor through a named pipe on Windows, or a Unix socket on a Mac. The following diagram shows the connection on Windows.

```text
+----------+    MCP (stdio)    +------------------+   named pipe   +--------------+
|  AI app  | <---------------> | emeditor-mcp.exe | <------------> | EmEditor.exe |
+----------+                   |      (shim)      |                +--------------+
                               +------------------+
```

- The MCP connection to EmEditor is local via STDIO, not over the internet.
- The MCP server and EmEditor verify each other's digital signatures.
- On Windows, the named pipe between them is set to EmEditor's integrity level, so an MCP server running with normal permissions cannot connect to EmEditor running as administrator. If EmEditor runs as administrator, the AI app and the MCP server must also run as administrator.
- On a Mac, the connection uses a Unix socket that only your user account can open, and both sides check that the other runs as the same user. An MCP server running with normal permissions cannot connect to EmEditor running as root.
- Each tool carries an annotation that indicates whether it is read-only or may modify your document, so your AI app is aware about which tools only read and which ones can modify files.
