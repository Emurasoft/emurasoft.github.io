# 尋找 CSV、JSON 和其他檔案中的錯誤

EmEditor 可以檢查檔案的語法，並顯示錯誤的位置。例如，它可以找出 CSV 檔案中缺少的引號，或 JSON 檔案中缺少的逗號。{{pro}}

在 **檢視** 功能表中，選擇 [**語法檢查器**](../../cmd/view/toggle_validation_bar)。錯誤會顯示在清單中。若要移至某個錯誤，請按兩下該錯誤。

若要在變更文件後再次檢查，請在 **工具** 功能表中選擇 [**全部命令**](../../cmd/tools/all_commands)，然後選擇 **編輯** \> [**語法檢查**](../../cmd/edit/csv_validate)。

## 如果沒有檢查檔案

1. 在 **工具** 功能表中選擇 [**目前的組態屬性**](../../cmd/tools/customize)，然後開啟 [**語法檢查** 頁面](../../dlg/properties/validation/index)。
2. 勾選 **啟用語法檢查**。
3. 在 **文件類型** 清單中，選擇檔案的類型，例如 **JSON**，然後按一下 **確定**。

CSV 檔案只有在 [CSV 模式](edit_csv)中才會接受檢查。EmEditor for Mac 可以檢查 CSV、JSON 和 XML 檔案。

EmEditor 會在每個錯誤下方顯示紅色波浪底線。若要閱讀訊息，請將滑鼠指標移到錯誤上。

## 自動顯示清單

在同一個頁面的 **顯示清單** 清單中，選擇 **僅在偵測到錯誤時**。之後開啟有錯誤的檔案時，就會顯示清單。

## 另請參閱

- [檢視和編輯 CSV 檔案](edit_csv)
- [格式化 JSON 和其他原始碼](edit_format)
- [使用程式碼自動完成和其他原始碼輔助功能](../customize/usage_language_server)
