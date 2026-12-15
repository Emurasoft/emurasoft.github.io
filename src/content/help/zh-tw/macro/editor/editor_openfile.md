# OpenFile 方法 (Editor 對象)

打開一個已存在的檔案。

### \[JavaScript\]

```javascript
editor.OpenFile( strFileName[, nEncoding[, nFlags]] );
```

### \[VBScript\]

```vbscript
editor.OpenFile strFileName[, nEncoding[, nFlags]]
```

## 參數

`strFileName`

指定要打開的檔案的完整路徑和名稱。

`nEncoding`

從 **[編碼常數](../const/const_encoding)** 中選擇或指定任一用於 Windows 操作系統的編碼。如果 0 被指定或省略，這個方法會用屬性預設的編碼打開檔案。

`nFlags`

指定一個下列對話方塊的組合。 如 nEncoding 是 0 或被省略，eeOpenDetectUnicode、eeOpenDetectUTF8、eeOpenDetectCharset 和 eeOpenDetectAll 會被忽略。

|     |     |
| --- | --- |
| eeOpenAllowNewWindow | 如果當前文檔被命名或修改，把文檔作為一個新視窗打開。 |
| eeOpenDetectUnicode | 偵測 Unicode 簽名 (BOM)。 |
| eeOpenDetectUTF8 | 偵測 UTF-8。 |
| eeOpenDetectCharset | 偵測 HTML/XML 字符集。 |
| eeOpenDetectAll | 偵測所有編碼。 |
| eeUseDiskMode | 打開檔案時用啟用磁碟的模式。 |
| eeDontUseDiskMode | 打開檔案時不使用啟用磁碟的模式。如果既沒有指定 eeUseDiskMode 也沒有指定 eeDontUseDiskMode，EmEditor 會根據要打開的檔案大小自動選擇使用啟用磁碟的模式。 |

## 備註

如果無法打開檔案，會發生錯誤。

## 版本

支持 EmEditor 4.00 或之後的版本。但是，nEncoding 和 nFlags 參數能在 5.00 或之後的版本上被省略。
