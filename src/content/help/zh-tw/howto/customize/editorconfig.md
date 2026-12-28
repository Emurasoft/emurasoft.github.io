# 使用專案的設定 (EditorConfig)

專案中可以有檔名為 `.editorconfig` 的檔案。該檔案定義縮排等設定，讓參與專案的每個人都使用相同的設定。EmEditor 會自動讀取此檔案。{{pro}}

例如，下列檔案會將所有檔案的縮排設定為四個空格，並讓 Makefile 使用定位字元：

```ini
root = true

[*]
indent_style = space
indent_size = 4
charset = utf-8
trim_trailing_whitespace = true

[Makefile]
indent_style = tab
```

1. 在專案最上層的資料夾中，建立檔名為 `.editorconfig` 的檔案。
2. 輸入設定，然後儲存檔案。
3. 開啟專案中的檔案。

EmEditor 使用 `.editorconfig` 檔案時會通知您。此檔案的設定優先於組態的設定。

在 Mac 上，EmEditor 需要您的許可才能讀取資料夾。請在 **檔案** 功能表中，選擇 **允許此資料夾中的 .editorconfig**。

## 關閉此功能

1. 在 **工具** 功能表中選擇 [**自訂**](../../cmd/tools/common_settings)，然後開啟 [**編輯** 頁面](../../dlg/customize/edit/index)。
2. 取消勾選 **使用 .editorconfig**，然後按一下 **確定**。

## 另請參閱

- [EditorConfig](https://editorconfig.org/)
- [變更縮排](../edit/edit_tab)
- [變更檔案的編碼](../file/file_encoding)
