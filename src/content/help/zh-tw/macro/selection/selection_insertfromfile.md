# InsertFromFile 方法 (Selection 物件)

在游標位置處插入指定檔案的內容。

### \[JavaScript\]

```javascript
document.selection.InsertFromFile( strFileName, nEncoding, nFlags );
```

### \[VBScript\]

```vbscript
document.selection.InsertFromFile strFileName, nEncoding, nFlags
```

## 參數

`strFileName`

指定要開啟的檔案的完整路徑以及名稱。

`nEncoding`

從[編碼常數](../const/const_encoding)中選擇或指定任何用於 Windows 操作系統的代碼頁。

`nFlags`

指定一個下列值的組合:
|     |     |
| --- | --- |
| eeOpenDetectUnicode | 偵測 Unicode 簽章 (BOM)。 |
| eeOpenDetectUTF8 | 偵測 UTF-8。 |
| eeOpenDetectCharset | 偵測 HTML/XML 字元集。 |
| eeOpenDetectAll | 偵測所有編碼。 |

## 範例

### \[JavaScript\]

以下範例會在游標處插入檔案的文字。

```javascript
document.selection.InsertFromFile( "C:\\Test\\file.txt", eeEncodingUTF8, 0 );
```

## 版本

支援 EmEditor 4.00 或之後的版本。
