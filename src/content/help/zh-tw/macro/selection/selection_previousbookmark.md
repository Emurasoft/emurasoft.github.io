# PreviousBookmark 方法 (Selection 物件)

移動到文件中的上一個書籤處。

### \[JavaScript\]

```javascript
bFound = document.selection.PreviousBookmark();
```

### \[VBScript\]

```vbscript
bFound = document.selection.PreviousBookmark
```

## 返回值

返回 true 如果上一個書籤被找到；返回 false 如果沒有找到。

## 範例

### \[JavaScript\]

以下範例會移至上一個書籤，如果上方沒有書籤，則移至最後一個書籤。

```javascript
if( !document.selection.PreviousBookmark() ) {
	document.selection.EndOfDocument();
	document.selection.PreviousBookmark();
}
```

## 版本

支援 EmEditor 4.00 或之後的版本。
