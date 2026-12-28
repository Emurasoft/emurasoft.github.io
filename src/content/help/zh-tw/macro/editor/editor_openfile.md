# OpenFile 方法 (Editor 物件)

開啟一個已存在的檔案。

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

指定要開啟的檔案的完整路徑和名稱。

`nEncoding`

從 **[編碼常數](../const/const_encoding)** 中選擇或指定任一用於 Windows 操作系統的編碼。如果 0 被指定或省略，這個方法會用屬性預設的編碼開啟檔案。

`nFlags`

指定一個下列值的組合。 如 nEncoding 是 0 或被省略，eeOpenDetectUnicode、eeOpenDetectUTF8、eeOpenDetectCharset 和 eeOpenDetectAll 會被忽略。

|     |     |
| --- | --- |
| eeOpenAllowNewWindow | 如果目前文件已有標題或已修改，則在新視窗中開啟。 |
| eeOpenDetectUnicode | 偵測 Unicode 簽章 (BOM)。 |
| eeOpenDetectUTF8 | 偵測 UTF-8。 |
| eeOpenDetectCharset | 偵測 HTML/XML 字元集。 |
| eeOpenDetectAll | 偵測所有編碼。 |
| eeUseDiskMode | 開啟檔案時用啟用磁碟的模式。 |
| eeDontUseDiskMode | 開啟檔案時不使用啟用磁碟的模式。如果既沒有指定 eeUseDiskMode 也沒有指定 eeDontUseDiskMode，EmEditor 會根據要開啟的檔案大小自動選擇使用啟用磁碟的模式。 |

## 備註

如果無法開啟檔案，會發生錯誤。

## 範例

### \[JavaScript\]

以下範例會以 UTF-8 開啟檔案。

```javascript
editor.OpenFile( "C:\\Test\\file.txt", eeEncodingUTF8, eeOpenAllowNewWindow );
```

以下範例會開啟檔案，並讓 EmEditor 偵測 UTF-8 和簽名 (BOM)。

```javascript
editor.OpenFile( "C:\\Test\\file.txt", eeEncodingSystemDefault, eeOpenAllowNewWindow | eeOpenDetectUnicode | eeOpenDetectUTF8 );
```

## 版本

支援 EmEditor 4.00 或之後的版本。但是，nEncoding 和 nFlags 參數能在 5.00 或之後的版本上被省略。
