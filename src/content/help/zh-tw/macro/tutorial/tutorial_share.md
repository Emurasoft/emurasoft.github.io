# 與其他人共用巨集 (教學)

巨集是文字檔案，因此您可以將巨集傳送給其他人，或複製到其他電腦。執行巨集需要 EmEditor Professional。

## 共用之前

- **選擇引擎。** 其他電腦的預設引擎可能不同。請在頂端寫上 `#language = "V8"` 或 `#language = "JScript"`。請參閱[JScript 和 V8 (功能)](../features/engines)。
- **附上所有檔案。** 請同時傳送 [`#include`](../directive/include) 和 [`#icon`](../directive/icon) 的檔案。如果巨集中只有檔案的名稱而沒有資料夾，請將這些檔案與巨集放在相同的資料夾中。
- **不要寫自己的路徑。** 每台電腦的 `C:\\Users\\...` 都不同。此巨集會開啟與巨集位於相同資料夾中的檔案：

```javascript
strFolder = ScriptFullName.substr( 0, ScriptFullName.length - ScriptName.length );
editor.OpenFile( strFolder + "list.txt", 0, eeOpenAllowNewWindow );
```

- **檢查版本。** 舊版本中沒有新的方法。如果 EmEditor 的版本太舊，此巨集會停止：

```javascript
n = parseFloat( editor.Version );
if( n < 25 ) {
	alert( "此巨集需要 EmEditor 25 或之後的版本。" );
	Quit();
}
```

- 如果巨集包含 ASCII 以外的字元，例如中文字或 é，請**以包含簽名 (BOM) 的 UTF-8 儲存**。
- **移除機密資訊。** 請勿在巨集中留下密碼或 API 金鑰。
- **說明巨集的功能。** 頂端的註解可以讓其他人知道巨集會變更什麼：

```javascript
// 刪除所有行尾的空格。會處理目前的文件。
document.selection.Replace( "[ \\t]+$", "", eeReplaceAll | eeFindReplaceRegExp );
```

## 使用其他人的巨集

巨集可以讀取、變更和刪除檔案，因此執行之前請先閱讀其內容，並且只執行您信任的巨集。然後依照[執行巨集檔案](../../howto/macro/macro_run)中的步驟操作。

## 適用於 Windows 和 Mac

許多巨集在兩者上都能執行。如需了解不同之處，請參閱[Mac 上的巨集](../../howto/mac/mac_macros)。

## 另請參閱

- [在多個巨集中使用相同的程式碼 (教學)](tutorial_include)
- [為巨集製作工具列按鈕 (教學)](tutorial_toolbar)
