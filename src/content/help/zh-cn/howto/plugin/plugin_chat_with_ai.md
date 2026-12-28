# 使用与 AI 聊天插件

## 安装
在 EmEditor for Mac 中，与 AI 聊天已内置，无需安装。PowerShell 工具在 EmEditor for Mac 中不可用。

**与 AI 聊天** 功能由 **ChatAI** 插件提供。ChatAI 已包含在 Microsoft Store、`.appinstaller` 和 `.msix` 版本的 EmEditor 中，因此无需单独安装。如果您使用 `.msi` 安装程序版或便携版，请按照以下步骤安装。

### EmEditor .msi 安装程序
1. 从 [ChatAI 插件下载页面](https://www.emeditor.com/download-chatai/)下载安装程序。
2. 运行已下载的安装程序。
3. 打开 EmEditor，依次转到**自定义** > **AI 选项**。勾选**启用 AI**。

### 便携版
1. 从 [ChatAI 插件下载页面](https://www.emeditor.com/download-chatai/)下载 zip 压缩包。
2. 将 `ChatAI.dll` 解压到 EmEditor 文件夹中的 `PlugIns` 文件夹。
3. 在 EmEditor 中导航到[**自定义插件**](../../cmd/tools/customize_plug_ins)，并**添加**`ChatAI.dll` 文件。
4. 打开 EmEditor，前往到**自定义** > **AI 选项**。勾选**启用 AI**。

## API 密钥
要开始使用与 AI 聊天，请从以下 AI 提供商中创建并复制一个 API 密钥。

### Anthropic
1. 登录 Claude Console，并访问 [API 密钥页面](https://platform.claude.com/settings/keys)。
2. 点击 **创建密钥**，并为该密钥添加名称。
3. 复制该 API 密钥。

### Deepseek
1. 登录您的 Deepseek 账号并访问 [API 密钥页面](https://platform.deepseek.com/api_keys)。
2. 点击**创建新 API 密钥**，为密钥添加名称。
3. 复制该 API 密钥。

### Google
1. 登录您的 Google AI Studio 帐户，并访问 [API 密钥页面](https://aistudio.google.com/u/1/apikey)。
2. 点击 **+ 创建 API 密钥**。
3. 如果出现提示，请选择一个现有的 Google Cloud 项目以创建 API 密钥。
4. 复制该 API 密钥。

### OpenAI
1. 登录您的 OpenAI 账号并访问 [API 密钥页面](https://platform.openai.com/api-keys)。
2. 点击 **Create a new secret key**。或者，您也可以添加名称并选择一个项目。
3. 选择 **All** 权限，或选择 **Restricted** 并添加下方所需权限。随着新功能的增加，所需资源可能会有所变化：
   - **Model capabilities**：**Write**
   - **Responses API**：**Write**
   - 其他所有资源：**None**
4. 复制生成的 API 密钥。

## 安装
1. 安装 **ChatAI** 后，主菜单中应出现 **AI** 菜单。打开 **AI** 菜单并选择 **与 AI 聊天**。
2. 在 **与 AI 聊天** 应用中，点击侧边栏的 ⚙️ 按钮并选择**设置**。
3. 选择您想要的**服务提供商**。
4. 将您的 API 密钥粘贴到**API 密钥**字段中。

## 聊天面板
- 在底部输入框中输入您的问题或提示，按回车或点击 **&#8593;** 发送。
- 您的消息会显示在右侧，AI 的回复会很快显示在下方。提示和回复会保留在对话中，以便上下文相关的回答。
- 将鼠标悬停在任意消息上，可以看到以下按钮：
  - **复制到剪贴板**：将消息复制到剪贴板
  - **复制到新文档**：打开一个新文档并插入文本
  - **编辑消息**：对消息进行修改
  - **重新生成回复**：基于相同提示请求新的回复。如果您想要不同的表达方式时很有用。
- 点击 **⋯** 按钮或右键点击任意消息可获得更多选项：
  - **复制到编辑器**：将文本插入到编辑器的光标位置
  - **消息信息**：显示该消息的详细信息

## 聊天输入
- 在聊天面板底部的输入框中输入你的提示词。
- 单击 **上传文件** 按钮上传文件。  
  - 此功能仅适用于 Google 和 OpenAI。文件搜索会产生额外费用。  
  - 单击 **浏览**，通过文件浏览器对话框选择受支持的文件。  
  - 上传文件后，“与 AI 聊天”会同时创建文件资源和向量存储资源。之后即可在聊天过程中引用该文件。  
  - 已上传的文件会显示在输入框下方。单击文件可将其移除，或右键单击以查看更多选项。  
  - 引用已上传的文件通常比直接将文件内容复制粘贴到聊天中消耗更少的代币（token）。  
- 单击 **AI 模型名称** 以更改每个聊天的设置。  
  - 在此处所做的更改仅应用于当前聊天会话。要调整全局设置，请使用侧边栏中的 **设置** 按钮。  
- 单击 🔨（**工具**）按钮查看工具调用的设置。这些 EmEditor 工具允许 AI 读取或修改你的文档。  
  - 使用工具会产生额外的 token 费用。  
- 单击 🔌（**MCP**）按钮打开 MCP 连接器设置。MCP 连接器将在单独的章节中说明。

## 侧边栏
- 对话会在侧边栏中列出。点击 **+ 新建聊天** 创建一个新的聊天，对话内容将彼此独立。该聊天中的回复只会使用该聊天中的上下文消息。
- 点击任意条目的 **&#8230;** 可选择以下操作：
  - **删除聊天**：清除该聊天中的所有消息
  - **复制到新文档**：将该会话中的所有消息复制到新文档
- 您可以通过点击**关闭侧边栏**按钮隐藏侧边栏。

## 搜索
* 点击侧边栏中的 🔍 按钮以搜索聊天消息。
* 在搜索框中输入关键词以显示匹配的消息。
* 在结果列表中选择一条消息，即可直接跳转到聊天面板中的对应位置。

## 设置
- 您可以通过点击侧边栏的 ⚙️ 按钮并选择**设置**来更改 AI 连接和用户界面设置。
- **AI 连接**
  - 配置应用如何连接到 AI 服务。
  - 点击**测试连接**，应用会通过发送一个小的 AI 请求来检查设置是否正确。
- **AI 参数**
  - 调整 AI 生成的相关参数。
  - 支持聊天补全和推理模型。
  - 详细设置请参考各提供商的文档：
    - [Anthropic](https://platform.claude.com/docs/en/api/typescript/messages/create)
    - [Deepseek](https://api-docs.deepseek.com/api/create-chat-completion)
    - [Google](https://ai.google.dev/api/generate-content)
    - [OpenAI](https://platform.openai.com/docs/api-reference/chat/create)
- **文件**
  - 这些用于 OpenAI 文件搜索功能的选项用于控制文件和向量存储的过期时间。
- **MCP 连接器**
  - MCP 连接器用于连接外部服务。MCP 将在单独的章节中说明。
- **工具调用**
  - 这些 EmEditor 工具可供 AI 访问，以读取或修改您的文档。
  - 通过单击**工具**按钮，可以在聊天输入框中启用工具调用。
  - **自动模式**会自动执行通常需要确认的工具调用。有风险的调用仍会先征求您的确认，有害的调用会被阻止。此选项默认关闭，并会消耗额外的 token。需要 EmEditor v26.5 或更高版本。
  - **延迟加载**只在 AI 需要时加载 MCP 工具的定义。当可用的工具很多时，可以节省 token。此选项默认开启。
- **调试日志选项**
  - 调试日志有助于诊断应用的技术问题。
- **重置设置**
  - 删除所有聊天记录或将所有设置重置为默认值。
- **更新**
  - 允许您手动更新应用。
- **用户界面**
  - 这些设置可自定义与 AI 聊天的界面。

## 已上传的文件
- 要查看已上传的文件和向量存储，请点击侧边栏中的 ⚙️ 按钮，并选择 **已上传的文件**。
- 该对话框会显示与您的账户或组织关联的所有文件和向量存储。对于每个向量存储，还会显示其关联的聊天以及当前状态。
  - 已过期的向量存储不会产生存储费用。
- 您可以从您的账户或组织中选择并删除文件或向量存储。

## 导入与导出聊天
- 您可以将聊天对话导出到文件。该文件可以导入以恢复对话。

## LM Studio 设置说明
集成 LM Studio 需要进行初始设置。请按照以下步骤设置 LM Studio。

1. 从 [lmstudio.ai](https://lmstudio.ai/) 下载并安装 LM Studio。
2. 在 LM Studio 中，前往 **Discover** 标签页下载模型。
    - 推荐尝试 `qwen3-vl-8b` 模型，因为它可以在大多数电脑上运行。
    - 加载系统不支持的模型可能会导致错误。
3. 在 LM Studio 窗口顶部，加载您下载的模型。
4. 前往 **Developer** 标签页。点击左上角的开关以启动服务器，状态应显示为“Status: Running”。
5. 打开开关旁边的**设置**。**启用 CORS**。
6. 打开 **与 AI 聊天** 并进入**设置**。
7. 在 **AI 连接**页面，将**提供商**设置为“LM Studio/OpenAI 兼容”。**API 密钥**字段留空。
8. 前往 **AI 参数**页面。在**模型**下选择您下载的模型。
   - 如果未列出，请确认 LM Studio 已启用 CORS。您也可以选择“其他”手动输入模型名称。
9. 返回 **AI 连接**，点击**测试连接**以确保可以连接到 LM Studio。

- 每次重启电脑后，LM Studio 服务会自动启动。但在与 AI 聊天中使用前，您需要手动加载模型。

## MCP 连接器

MCP（Model Context Protocol，模型上下文协议）让 AI 可以连接外部服务。在 **MCP 连接器** 设置页面上，您可以切换连接器旁边的开关来启用或禁用该连接器。在 Mac 上，MCP 连接器需要 EmEditor for Mac v26.5.2 或更高版本。

- 单击 **+ 添加 MCP 连接器** 以连接新的 MCP 服务器。
  1. 首先，将 MCP 服务器的配置 JSON 粘贴到文本框中。以下是配置 JSON 的示例：
     ```json
     {
       "mcpServers": {
         "cloudflare-api": {
           "url": "https://mcp.cloudflare.com/mcp"
         }
       }
     }
     ```
    - 支持 HTTP 和 STDIO 服务器，不支持 SSE 连接。
    - 对于 HTTP 服务器，可以在配置中包含自定义标头，也支持 OAuth 2.0 身份验证。
    - STDIO 服务器以本地命令（例如 `npx` 或 `uvx`）在您的计算机上运行，需要 EmEditor v26.5 或更高版本。请指定 `command` 和 `args`，而不是 `url`：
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
    - EmEditor for Mac 在首次运行 STDIO 服务器的程序之前会显示命令并询问您。它还可能要求您保存一个辅助脚本，运行本地程序需要该脚本。{{mac}}
    - 您也可以用 Claude CLI 命令的形式粘贴 MCP 配置，例如：
      ```
        claude mcp add --transport http stripe https://mcp.stripe.com/
      ```

  2. 如果服务器需要 OAuth 身份验证，系统会提示您使用网页浏览器登录该服务。
  3. 输入 MCP 连接器的名称。添加连接器后，即可在新的聊天中使用。

## 供其他应用使用的 EmEditor 帮助页面 MCP

与 AI 聊天可以使用 EmEditor 帮助页面 MCP 连接器访问 EmEditor 帮助页面，从而提供比网页搜索工具更准确、更及时的 EmEditor 相关回答。虽然“与 AI 聊天”内置了此 MCP 连接器，但你也可以从其他应用连接到它。更多信息请参阅 [EmEditor Help Pages MCP](https://github.com/Emurasoft/emeditor-help-mcp) 项目。

## 禁用 AI 功能

请参阅[EmEditor 中是否提供 AI 功能？](https://www.emeditor.com/faq/installation-faq/are-ai-features-enabled-in-emeditor/)。
