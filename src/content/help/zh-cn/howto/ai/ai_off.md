# 关闭 AI 功能

AI 功能默认处于关闭状态，需要你自行启用。只有在你使用这些功能期间，EmEditor 才会将文本发送给 AI 供应商。例如，启用输入建议后，当你停止输入片刻时，EmEditor 会发送光标附近的文本。

## 只为自己关闭

1. 在 **AI** 菜单上选择 **自定义** \> [**AI 选项**](../../cmd/ai/customize_ai)。
2. 取消勾选 **启用 AI**，然后点击 **确定**。

这样，其他 AI 应用也无法再使用 EmEditor。如果只想阻止这些应用，请改为取消勾选 **启用 MCP 服务器**。

如果只想关闭输入时的建议，请在 **AI** 菜单上取消勾选 [**AI 辅助写作**](../../cmd/ai/ai_assisted_writing)。这只适用于当前配置。

## 为计算机的所有用户关闭 {{win}}

你需要拥有管理员权限。

1. 在 **工具** 菜单上选择 [**自定义**](../../cmd/tools/common_settings)，然后打开 [**AI 选项** 页面](../../dlg/customize/ai/index)。
2. 点击 **禁用 AI（每台计算机）**。

之后，任何人都无法在这台计算机上启用 AI 功能。要重新允许使用，请在同一页面上点击 **启用 AI（每台计算机）**。

如果你管理多台计算机，也可以改为在注册表中设置以下值。设置该值后，此页面上的按钮将不可用。要重新允许使用 AI 功能，请删除该值。

```text
HKEY_LOCAL_MACHINE\Software\Policies\Emurasoft\EmEditor
DisableAIAdmin = REG_DWORD 1
```

## 另请参阅

- [设置 AI 功能](ai_setup)
- [EmEditor MCP 服务器](../mcp/index)
