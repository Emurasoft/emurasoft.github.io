# OpenLink 方法 (Selection 对象)

打开光标处的超链接。

### \[JavaScript\]

```javascript
document.selection.OpenLink();
```

### \[VBScript\]

```vbscript
document.selection.OpenLink
```

## 示例

### \[JavaScript\]

下面的示例转到文档中的第一个网址，并将其打开。

```javascript
document.selection.StartOfDocument();
if( document.selection.Find( "https://", eeFindNext | eeFindReplaceQuiet ) ) {
	document.selection.OpenLink();
}
```

## 版本

支持 EmEditor 4.00 或之后的版本。
