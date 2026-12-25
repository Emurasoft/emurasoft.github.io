# AI 辅助写作命令

## 摘要

启用或禁用 AI 辅助写作。

## 说明

为当前配置启用或禁用 AI 辅助写作。此设置与配置属性的 [**AI 辅助** 页面](../../dlg/properties/ai_assist/index) 中的 **启用 AI 辅助写作** 复选框相同。

启用 AI 辅助写作后，当你在行尾输入文字时，EmEditor 会在光标处显示建议。显示建议时，可以使用以下按键：

| 按键 | 操作 |
| --- | --- |
| Tab 或 End | 接受整条建议。 |
| 右箭头键 | 接受下一个字符。 |
| Ctrl+右箭头键 | 接受下一个单词。 |
| Ctrl+Space | 请求其他建议。 |
| Esc | 取消建议。 |

如果没有显示建议，在行中的任意位置按 Ctrl+Space 即可请求建议。

只有在 **自定义** 对话框的 [**AI 选项** 页面](../../dlg/customize/ai/index) 中勾选了 **启用 AI** 复选框并指定了供应商和模型时，此命令才可用。

此命令仅在 EmEditor Professional 中可用。

## 运行方法

- 默认菜单: **AI** \> **AI 辅助写作**
- [所有命令](../tools/all_commands): **AI** \> **AI 辅助写作**
- 工具栏: AI 工具栏上的第一个按钮
- 状态栏: 无
- 默认快捷键: 无

## 插件命令 ID

```
EEID_AI_ASSISTED_WRITING (23288)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23288);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23288
```
