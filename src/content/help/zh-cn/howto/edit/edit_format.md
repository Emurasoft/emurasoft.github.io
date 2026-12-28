# 格式化 JSON 和其他源代码 {{win}}

EmEditor 可以在源代码中添加换行符和缩进，使其易于阅读。例如，它会将 `{"a":1,"b":[1,2]}` 改为：{{pro}}

```json
{
	"a": 1,
	"b": [
		1,
		2
	]
}
```

1. 打开文件。如果文本是粘贴到新文档中的，请先选择[配置](../customize/config_select)，例如 **JSON**。
2. 按 **Ctrl+K**，然后按 **D**。

要只格式化文档的一部分，请选择该部分，然后在 **转换** 菜单上选择 [**格式化**](../../cmd/convert/format_selection)，或按 **Ctrl+K**，然后按 **F**。

你可以格式化 JSON、HTML、CSS 和 JavaScript。对于其他语言，是否支持取决于语言服务器。

## 如果没有任何变化

- 打开文件后，语言服务器需要几秒钟才能启动。
- 检查是否已勾选 **启用语言服务器协议**。请参阅[使用代码完成和其他源代码辅助功能](../customize/usage_language_server)。
- 如果源代码中有错误，请先更正错误。

## 另请参阅

- [**格式化文档** 命令](../../cmd/convert/format_document)
- [更改缩进](edit_tab)
- [查找配对的括号和标签](edit_bracket)
- [查找 CSV、JSON 和其他文件中的错误](edit_syntax_check)
