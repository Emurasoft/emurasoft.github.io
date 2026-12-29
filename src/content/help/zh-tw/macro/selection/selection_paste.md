# Paste 方法 (Selection 物件)

在游標處插入剪貼簿內容。

### \[JavaScript\]

```javascript
document.selection.Paste( [ nFlags ] );
```

### \[VBScript\]

```vbscript
document.selection.Paste [ nFlags ]
```

## 參數

`nFlags`

選用。指定一個下列值的組合:

|     |     |
| --- | --- |
| eeCopyUnicode | 貼上為 Unicode (預設) 。 |
| eeCopyQuotes | 貼為引文。 |
| eeCopyNL | 用新行貼上。 |
| eeCopySystemDefault | 貼上為 [系統預設編碼](../../glossary/systemdefaultencoding)。不能與其他值組合。 |

## 範例

### \[JavaScript\]

以下範例會在文件的結尾貼上文字。

```javascript
document.selection.EndOfDocument();
document.selection.Paste();
```

## 版本

支援 EmEditor 4.00 或之後的版本。
