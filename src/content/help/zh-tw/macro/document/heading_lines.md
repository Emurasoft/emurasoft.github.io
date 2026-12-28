# HeadingLines 屬性 (Document 物件)

檢索或設定標題的行數 (不能捲動的區域)。該值必須在 0 到 8 之間。

### \[JavaScript\]

```javascript
n = document.HeadingLines;
document.HeadingLines = n;
```

### \[VBScript\]

```vbscript
n = document.HeadingLines
document.HeadingLines = n
```

## 範例

### \[JavaScript\]

以下範例會讓第一行一直顯示在視窗的頂端。

```javascript
document.HeadingLines = 1;
```

## 版本

支援 EmEditor 14.6 或之後的版本。
