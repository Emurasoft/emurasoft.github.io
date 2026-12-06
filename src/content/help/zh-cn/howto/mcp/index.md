# EmEditor MCP 服务器

MCP (Model Context Protocol) 可让 AI 应用连接到外部服务。EmEditor 提供 MCP 服务器，让 AI 应用能够访问 EmEditor 的信息。

## EmEditor 帮助页面 MCP

[EmEditor 帮助页面 MCP 服务器](https://github.com/Emurasoft/emeditor-help-mcp)（MCP 服务器名称 `emeditor-help-mcp`）提供对托管在 [help.emeditor.com](https://help.emeditor.com) 上的 EmEditor 帮助页面的访问。它有两个工具：一个用于搜索帮助页面，另一个用于读取帮助页面。

在 AI 应用中使用此 MCP 服务器，AI 回答 EmEditor 相关问题的准确度将高于全网搜索工具。

服务器托管在 `https://help.emeditor.com/mcp`。连接不需要身份验证，它使用 Streamable HTTP 传输协议。

## 添加此 MCP 服务器

请根据你使用的 AI 应用，按照下面的说明操作。

### EmEditor 中的与 AI 聊天

[与 AI 聊天](../plugin/plugin_chat_with_ai) 内置了 EmEditor 帮助页面 MCP 连接器。只需启用该连接器即可开始使用。

1. 在 EmEditor 中打开与 AI 聊天。如果未安装与 AI 聊天，请参阅[这些说明](../plugin/plugin_chat_with_ai)。
2. 在与 AI 聊天中，点击侧边栏顶部的 **⚙️** 按钮，然后选择**设置**。前往 **MCP 连接器**页面。
3. 启用 **EmEditor 帮助页面**。该连接器将在新聊天中可用。

### Claude

1. 打开 Claude，然后前往**插件**。
2. 点击**添加** > **添加市场**，然后选择**从仓库添加**。
3. 输入 `Emurasoft/claude-plugin`。可选择**自动同步**。点击**同步**。
4. 返回**插件**列表。点击 **EmEditor 帮助页面**，然后点击**完成设置**。在 **help** 连接器上点击**添加**。使用默认连接器设置进行确认。在 **help** 连接器上点击**连接**，然后点击**完成**。

下次使用同一账户登录并启动会话时，该插件会以 `emeditor-help-pages@synced` 的形式加载到 Claude Code 中。

### Claude Code

1. 在终端中添加市场：`claude plugin marketplace add Emurasoft/claude-plugin`。
2. 安装插件：`claude plugin install emeditor-help-pages@emurasoft`。
3. 启动新会话，或运行 `/reload-plugins`，然后使用 `/mcp` 检查 `help` 服务器是否已连接。

### ChatGPT

1. 前往**设置** > **安全和登录**。
2. 启用**开发者模式**。
3. 关闭**设置**，前往**插件**页面。
4. 点击 **+**，然后点击**创建应用**。
5. 点击**创建 MCP 应用**。
6. 在**新插件**中，设置以下字段，然后点击**创建**。
   - **名称**：`EmEditor Help Pages`
   - **连接**：`https://help.emeditor.com/mcp`
   - **身份验证**：**无认证**
   - 确认底部的免责声明。

### 其他应用

对于上面未列出的应用，请查找添加 MCP 服务器的说明。出现提示时，请使用以下连接详细信息：

- **名称**：`EmEditor Help Pages`
- **服务器 URL**：`https://help.emeditor.com/mcp`
- **身份验证类型**：无需身份验证
- **传输协议**：Streamable HTTP

## 在聊天应用中使用 MCP 服务器

为你的应用启用 MCP 连接器后，试着问一个与 EmEditor 相关的问题，例如：

> 什么是 EmEditor 的与 AI 聊天？

在生成回答时，应用可能会显示一条消息，表明 AI 正在使用 EmEditor 帮助页面连接器检索信息。回答应包含直接来自帮助页面的准确、最新的相关信息。
