# 格式化 JSON 和其他原始碼 {{win}}

EmEditor 可以在原始碼中加入換行字元和縮排，讓原始碼更容易閱讀。例如，它可以將 `{"a":1,"b":[1,2]}` 變成這樣：{{pro}}

```json
{
	"a": 1,
	"b": [
		1,
		2
	]
}
```

1. 開啟檔案。如果是貼到新文件中的文字，請先選擇[組態](../customize/config_select)，例如 **JSON**。
2. 依序按 **Ctrl+K** 和 **D**。

若只要格式化文件的一部分，請選取該部分，然後在 **轉換** 功能表中選擇 [**格式化**](../../cmd/convert/format_selection)，或依序按 **Ctrl+K** 和 **F**。

您可以格式化 JSON、HTML、CSS 和 JavaScript。至於其他語言，則取決於語言伺服器是否支援。

## 如果沒有任何變化

- 開啟檔案後，語言伺服器需要幾秒鐘才能啟動。
- 請確認已勾選 **啟用語言伺服器通訊協定**。請參閱[使用程式碼自動完成和其他原始碼輔助功能](../customize/usage_language_server)。
- 如果原始碼中有錯誤，請先修正錯誤。

## 另請參閱

- [**格式化文件** 命令](../../cmd/convert/format_document)
- [變更縮排](edit_tab)
- [尋找對應的括弧和標籤](edit_bracket)
- [尋找 CSV、JSON 和其他檔案中的錯誤](edit_syntax_check)
