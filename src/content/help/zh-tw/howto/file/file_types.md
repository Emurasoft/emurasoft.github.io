# 支援的檔案類型

EmEditor 可以開啟任何文字檔，例如 `.txt`、`.log`、`.csv`、`.html` 和原始碼，檔案大小最大可達 16 TB。

## 編碼

EmEditor 支援 UTF-8、UTF-16LE、UTF-16BE、UTF-7，以及電腦上可用的所有其他編碼，例如西歐語言、日文 (Shift-JIS)、簡體中文 (GBK) 和韓文。若要變更編碼清單，請參閱[定義編碼](../customize/usage_code_page)。

## 換行字元

檔案可以使用 CR+LF (Windows)、LF (Linux 和 macOS) 或 CR。一個檔案中也可以有多種換行字元。

## 二進位檔案

若要檢視不是文字的檔案，請在 **檔案** 功能表中選擇 **重新載入**，然後選擇 [**二進位(十六進位檢視)**](../../cmd/file/file_reload_hex) 或 [**二進位(ASCII檢視)**](../../cmd/file/file_reload_binary)。若要尋找或變更位元組，請參閱[檢視或編輯二進位檔案](file_binary)。

EmEditor 不會顯示 Word、Excel 或 PDF 檔案的內容。

## 注意事項

- 如果將包含[空字元](../../glossary/nullcharacter)的檔案以文字形式開啟，EmEditor 會將空字元取代為空格。如果在屬性的 [**檔案** 頁面](../../dlg/properties/file/index)上勾選了 **發現空值字元時進行提示**，EmEditor 會就此發出警告。若要保留空字元，請以二進位檢視開啟檔案。
- 如果有些字元顯示為方框，請選擇支援該語言的[字型](../view/view_font)。
- 在阿拉伯文和希伯來文等從右到左書寫的語言中，游標的移動方式可能會出乎意料。

## 另請參閱

- [變更檔案的編碼](file_encoding)
- [在快速檢視模式中開啟和編輯巨型檔案](file_fast_view)
- [檢視或編輯二進位檔案](file_binary)
