# 使用程式碼自動完成和其他原始碼輔助功能 {{win}}

語言伺服器是一種能夠理解程式設計語言的程式。有了它，EmEditor 就可以建議名稱、顯示名稱的相關資訊，以及移至定義名稱的位置。{{pro}}

EmEditor 隨附 HTML、CSS、JSON、JavaScript 和 Perl 的語言伺服器。

1. 開啟原始碼檔案。
2. 在 **工具** 功能表中選擇 [**目前的組態屬性**](../../cmd/tools/customize)，然後開啟 [**語言伺服器** 頁面](../../dlg/properties/language_server/index)。
3. 勾選 **啟用語言伺服器通訊協定**。
4. 在 **文件類型** 清單中選擇語言。
5. 勾選 **顯示自動完成清單** 和 **顯示停留工具提示**，然後按一下 **確定**。

對於 HTML、CSS、JSON、JavaScript 和 Perl 檔案，這些選項預設已勾選。

對於 C/C++ 和 Python，請先安裝伺服器。請參閱 [**語言伺服器** 頁面](../../dlg/properties/language_server/index)。

## 可以執行的操作

- 若要查看名稱的相關資訊，請將滑鼠指標移到該名稱上。
- 若要移至定義名稱的位置，請以滑鼠右鍵按一下該名稱，然後選擇 [**移至定義**](../../cmd/search/go_to_definition)。
- 若要在文件中尋找名稱，請按 **Ctrl+Shift+S**，然後輸入名稱的一部分。
- 若要格式化選取的行，請在 **轉換** 功能表中選擇 [**格式化**](../../cmd/convert/format_selection)。並非所有伺服器都支援此功能。

## 尋找原始碼中的錯誤

1. 在同一個屬性中，開啟 [**語法檢查** 頁面](../../dlg/properties/validation/index)。
2. 勾選 **啟用語法檢查**，然後選擇 **文件類型**。

EmEditor 會在每個錯誤下方顯示紅色波浪線。若要在清單中檢視錯誤，請在 **檢視** 功能表中選擇 [**語法檢查器**](../../cmd/view/toggle_validation_bar)。

## 如果沒有語言伺服器

[字詞自動完成外掛程式](../plugin/plugin_wordcomplete)會建議文件中的單字和該語言的關鍵字。

## 另請參閱

- [將行變為註解](../edit/edit_comment)
- [醒目提示指定的單字](usage_hilite)
- [格式化 JSON 和其他原始碼](../edit/edit_format)
- [移至原始碼中的函式](../search/search_symbols)
- [尋找 CSV、JSON 和其他檔案中的錯誤](../edit/edit_syntax_check)
