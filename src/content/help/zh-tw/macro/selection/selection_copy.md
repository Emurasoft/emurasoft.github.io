# Copy 方法 (Selection 物件)

複製選定內容到剪貼簿上。

### \[JavaScript\]

```javascript
document.selection.Copy( [ nFlags ] );
```

### \[VBScript\]

```vbscript
document.selection.Copy [ nFlags ]
```

## 參數

`nFlags`

選用。指定下列值之一:

|     |     |
| --- | --- |
| eeCopyUnicode | 複製為 Unicode (預設) 。 |
| eeCopyQuotes | 複製為引用文字。 |

## 範例

### \[JavaScript\]

以下範例會將整個文件複製到剪貼簿。

```javascript
document.selection.SelectAll();
document.selection.Copy();
document.selection.Collapse();
```

## 版本

支援 EmEditor 4.00 或之後的版本。
