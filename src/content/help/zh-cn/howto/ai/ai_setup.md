# 设置 AI 功能

AI 功能默认处于关闭状态，需要你自行启用。你需要 Anthropic、Google 或 OpenAI 等 AI 供应商的账户，或者[在自己的计算机上运行的 AI 模型](ai_local)。{{pro}}

1. 如果你使用 `.msi` 版或便携版，请安装 [ChatAI 插件](https://zh-cn.emeditor.com/download-chatai/)。其他版本已包含 AI 功能。
2. 在 **AI** 菜单上选择 **自定义** \> [**AI 选项**](../../cmd/ai/customize_ai)。
3. 勾选 **启用 AI**，然后点击 **确定**。
4. 在供应商的网站上创建 API 密钥，然后复制它。有关步骤，请参阅[使用与 AI 聊天插件](../plugin/plugin_chat_with_ai)。
5. 在 **AI** 菜单上选择 [**与 AI 聊天**](../../cmd/ai/view_chat_ai)。
6. 点击侧边栏中的 ⚙️ 按钮，然后选择 **设置**。
7. 在 **AI 连接** 中，选择 **提供商**，然后将密钥粘贴到 **API 密钥** 框中。
8. 点击 **测试连接**。如果测试成功，请点击 **确定**。

供应商会按使用量收费。API 密钥与 ChatGPT 或 Claude 等应用的订阅不是一回事。

请妥善保管 API 密钥，不要让他人知道。如果密钥被他人看到，请在供应商的网站上删除它，然后创建新的密钥。

## 选择各项功能的供应商

API 密钥只需输入一次，但每项功能都有各自的供应商设置。

| 功能 | 选择供应商的位置 |
| --- | --- |
| [与 AI 聊天](../plugin/plugin_chat_with_ai) | 与 AI 聊天的设置中的 **AI 连接** |
| [AI 提示](../edit/edit_ai_prompt) | [**AI 提示** 页面](../../dlg/customize/ai_list/index)上每个提示的 **供应商 1**。如果未指定，v26.5.3 及更早版本会使用 OpenAI。 |
| [AI 辅助写作](../edit/edit_ai_writing) | [**AI 选项** 页面](../../dlg/customize/ai/index)上的 **供应商** |

## 如果连接测试失败

- 重新复制完整的密钥，注意不要带有空格。
- 在供应商的网站上，检查你的账户是否有余额。
- 如果你的网络需要代理服务器，请参阅[使用代理服务器](../customize/usage_proxy)。

## 另请参阅

- [在自己的计算机上使用 AI](ai_local)
- [关闭 AI 功能](ai_off)
