# EmEditor MCP 服务器

MCP (Model Context Protocol) 可让 AI 应用连接到外部服务。EmEditor 提供 MCP 服务器，让 AI 应用能够访问 EmEditor 及其信息。

## EmEditor MCP

EmEditor MCP 服务器（MCP 服务器名称 `emeditor`）让 Claude 等 AI 应用能够操作 EmEditor。AI 可以读取、搜索和编辑文档，打开和保存文件，使用 CSV 工具，以及运行宏。

该服务器内置于 EmEditor 中。在 Windows 上，还需要 **ChatAI** 插件。EmEditor 的 Microsoft Store、`.appinstaller` 和 `.msix` 版本已包含该插件。如果您使用 `.msi` 安装程序版或便携版，请先[安装该插件](../plugin/plugin_chat_with_ai)。EmEditor for Mac 不需要该插件。要启动服务器，请前往 **自定义** > **AI 选项**，然后打开 **启用 AI** 和 **启用 MCP 服务器**。它在本地连接到 EmEditor，而不是通过互联网连接。如果 EmEditor 没有运行，AI 可以使用 `StartEmEditor` 工具打开它；其他工具要求 EmEditor 正在运行。服务器使用标准输入/输出 (stdio) 传输，MCP 客户端使用 EmEditor 的 `/mcp` 选项启动它。请参阅[启动服务器的命令](#mcp-command)。如果 EmEditor for Windows 以管理员身份运行，AI 应用也必须以管理员身份运行。

### 启动服务器的命令 {#mcp-command}

AI 应用通过使用 [`/mcp` 选项](../file/file_commandline#commandline-options)运行 EmEditor 来启动 EmEditor MCP 服务器。`/mcp` 必须是第一个参数，并且必须为小写。

| EmEditor | 命令 | 参数 |
| --- | --- | --- |
| Microsoft Store、`.appinstaller`、`.msix` 和 `.msi` 安装程序版 | `emeditor.exe` | `/mcp` |
| 便携版 | EmEditor 文件夹中 `EmEditor.exe` 的完整路径 | `/mcp` |
| EmEditor for Mac | `/Applications/EmEditor.app/Contents/MacOS/EmEditor` | `/mcp` |

- 如果应用找不到 `emeditor.exe`，请重新启动该应用，或使用完整路径：Microsoft Store、`.appinstaller` 和 `.msix` 版本为 `C:\Users\Example\AppData\Local\Microsoft\WindowsApps\emeditor.exe`，`.msi` 安装程序版通常为 `C:\Users\Example\AppData\Local\Programs\EmEditor\EmEditor.exe`。
- 在 Mac 上，`/mcp` 需要 EmEditor for Mac v26.5.1 或更高版本。在 v26.5.0 中，请将命令设为 `/Applications/EmEditor.app/Contents/Helpers/emeditor-mcp`，不要指定参数。
- 指定 `/mcp` 时，EmEditor 不会打开窗口，而是运行 `emeditor-mcp`，将 AI 应用连接到正在运行的 EmEditor。

## EmEditor 帮助页面 MCP

[EmEditor 帮助页面 MCP 服务器](https://github.com/Emurasoft/emeditor-help-mcp)（MCP 服务器名称 `emeditor-help-mcp`）提供对托管在 [help.emeditor.com](https://help.emeditor.com) 上的 EmEditor 帮助页面的访问。它有两个工具：一个用于搜索帮助页面，另一个用于读取帮助页面。

在 AI 应用中使用此 MCP 服务器，AI 回答 EmEditor 相关问题的准确度将高于全网搜索工具。此 MCP 服务器的回答也有助于 EmEditor MCP 编写准确的宏。

服务器托管在 `https://help.emeditor.com/mcp`。连接不需要身份验证，它使用 Streamable HTTP 传输协议。

## 启用 EmEditor MCP

EmEditor MCP 默认处于关闭状态。在将应用连接到 EmEditor MCP 之前，请按照以下步骤启用它。

1. 在菜单中选择 **AI** > **自定义** > **AI 选项**。
2. 打开 **启用 AI** 和 **启用 MCP 服务器**。
3. 将服务器添加到你的 AI 应用。有关 Claude、Claude Code、ChatGPT 和其他应用的步骤，请参阅[添加 MCP 服务器](#adding-mcp-servers)。

## 添加 MCP 服务器 {#adding-mcp-servers}

请根据你使用的 AI 应用，按照下面的说明操作。

### EmEditor 中的与 AI 聊天

[与 AI 聊天](../plugin/plugin_chat_with_ai) 内置了 EmEditor 和 EmEditor 帮助页面 MCP 连接器。只需启用这些连接器即可开始使用。**EmEditor** 连接器是操作编辑器的本地服务器，**EmEditor 帮助页面** 连接器提供帮助页面。

1. 在 EmEditor 中打开与 AI 聊天。如果未安装与 AI 聊天，请参阅[这些说明](../plugin/plugin_chat_with_ai)。
2. 在与 AI 聊天中，点击侧边栏顶部的 **⚙️** 按钮，然后选择**设置**。前往 **MCP 连接器**页面。
3. 启用 **EmEditor** 和 **EmEditor 帮助页面**。这些连接器将在新聊天中可用。

### Claude

1. 打开 Claude，然后前往**插件**。
2. 点击**添加** > **添加市场**，然后选择**从仓库添加**。
3. 输入 `Emurasoft/claude-plugin`。可选择**自动同步**。点击**同步**。
4. 返回**插件**列表。点击 **EmEditor**，然后点击**添加**。这会安装 EmEditor MCP 服务器。
5. 点击 **EmEditor 帮助页面**，然后点击**完成设置**。在 **help** 连接器上点击**添加**。使用默认连接器设置进行确认。在 **help** 连接器上点击**连接**，然后点击**完成**。

下次使用同一账户登录并启动会话时，这些插件会以 `emeditor-mcp@synced` 和 `emeditor-help-pages@synced` 的形式加载到 Claude Code 中。

EmEditor MCP 服务器要求在 EmEditor 中打开 **启用 MCP 服务器**。如果 EmEditor 没有运行，请让 AI 打开它。如果 EmEditor 以管理员身份运行，Claude 也必须以管理员身份运行。

### Claude Code

1. 在终端中添加市场：

```
claude plugin marketplace add Emurasoft/claude-plugin
```

2. 安装插件：

```
claude plugin install emeditor-mcp@emurasoft
claude plugin install emeditor-help-pages@emurasoft
```

3. 启动新会话，或运行 `/reload-plugins`，然后使用 `/mcp` 检查 `emeditor` 和 `help` 服务器是否已连接。

EmEditor MCP 服务器要求在 EmEditor 中打开 **启用 MCP 服务器**。如果 EmEditor 没有运行，请让 AI 打开它。如果 EmEditor 以管理员身份运行，Claude Code 也必须以管理员身份运行。

### ChatGPT

ChatGPT 桌面应用可以启动本地 EmEditor MCP 服务器。网页版 ChatGPT 只能使用 EmEditor 帮助页面 MCP，不能使用 EmEditor MCP。

1. 打开 ChatGPT 桌面应用，前往**编辑** > **设置** > **插件**。
2. 点击**添加** > **添加 MCP 服务器**。将**名称**设为 `EmEditor`，选择 **STDIO**，并按照[启动服务器的命令](#mcp-command)设置命令和参数 (`/mcp`)。点击**保存**。
3. 再次点击**添加服务器**。将**名称**设为 `EmEditor Help Pages`，选择 **Streamable HTTP**，并将 **URL** 设为 `https://help.emeditor.com/mcp`。点击**保存**。
4. 点击**重新启动**。
5. 在输入框中键入 `/mcp`，检查 EmEditor 和 EmEditor Help Pages 服务器是否已连接。

### 其他应用

对于上面未列出的应用，请查找添加 MCP 服务器的说明。出现提示时，请使用以下连接详细信息。

EmEditor 帮助页面 MCP 服务器：

- **名称**：`EmEditor Help Pages`
- **服务器 URL**：`https://help.emeditor.com/mcp`
- **身份验证类型**：无需身份验证
- **传输协议**：Streamable HTTP

EmEditor MCP 服务器：

- **名称**：`EmEditor`
- **命令**：请参阅[启动服务器的命令](#mcp-command)。
- **参数**：`/mcp`
- **传输协议**：stdio

EmEditor MCP 服务器要求在 EmEditor 中打开 **启用 MCP 服务器**。如果 EmEditor 没有运行，请让 AI 打开它。在 Windows 上，应用必须以与 EmEditor 相同的权限级别运行。在 Mac 上，服务器只能打开 EmEditor 可以使用的文件和文件夹；请参阅 [Mac 上的文件、文件夹和权限](../mac/mac_files_permissions)。

## 在聊天应用中使用 MCP 服务器

为你的应用启用 MCP 连接器后，试着问一个与 EmEditor 相关的问题，例如：

> 什么是 EmEditor 的与 AI 聊天？

在生成回答时，应用可能会显示一条消息，表明 AI 正在使用 EmEditor 帮助页面连接器检索信息。回答应包含直接来自帮助页面的准确、最新的相关信息。

## EmEditor MCP 的安全性

EmEditor MCP 采取了多项措施，以确保只建立经过授权的连接。

当 AI 应用使用 `/mcp` 选项运行 EmEditor 时，EmEditor 会启动中转程序 (shim) `emeditor-mcp`。AI 应用通过 MCP 连接到中转程序，中转程序再连接到正在运行的 EmEditor：在 Windows 上使用命名管道，在 Mac 上使用 Unix 套接字。下图显示了 Windows 上的连接。

```text
+----------+    MCP (stdio)    +------------------+   named pipe   +--------------+
|  AI app  | <---------------> | emeditor-mcp.exe | <------------> | EmEditor.exe |
+----------+                   |      (shim)      |                +--------------+
                               +------------------+
```

- 与 EmEditor 的 MCP 连接是通过 STDIO 进行的本地连接，不经过互联网。
- MCP 服务器和 EmEditor 会相互验证对方的数字签名。
- 在 Windows 上，两者之间的命名管道设置为 EmEditor 的完整性级别，因此以普通权限运行的 MCP 服务器无法连接到以管理员身份运行的 EmEditor。如果 EmEditor 以管理员身份运行，则 AI 应用和 MCP 服务器也必须以管理员身份运行。
- 在 Mac 上，连接使用只有你的用户帐户才能打开的 Unix 套接字，并且双方都会检查对方是否以同一用户身份运行。以普通权限运行的 MCP 服务器无法连接到以 root 身份运行的 EmEditor。
- 每个工具都带有注释，指明它是只读的还是可能会修改文档，因此你的 AI 应用能够区分哪些工具只读取内容，哪些工具可以修改文件。
