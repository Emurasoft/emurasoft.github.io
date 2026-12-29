# OpenLink 方法 (Selection 物件)

開啟游標處的超連結。

### \[JavaScript\]

```javascript
document.selection.OpenLink();
```

### \[VBScript\]

```vbscript
document.selection.OpenLink
```

## 範例

### \[JavaScript\]

以下範例會移至文件中的第一個網址，並開啟該網址。

```javascript
document.selection.StartOfDocument();
if( document.selection.Find( "https://", eeFindNext | eeFindReplaceQuiet ) ) {
	document.selection.OpenLink();
}
```

## 版本

支援 EmEditor 4.00 或之後的版本。
