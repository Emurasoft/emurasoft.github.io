# NextBookmark 方法 (Selection 物件)

移動到文件中的下一個書籤處。

### \[JavaScript\]

```javascript
bFound = document.selection.NextBookmark();
```

### \[VBScript\]

```vbscript
bFound = document.selection.NextBookmark
```

## 返回值

返回 true 如果下一個書籤被找到；返回 false 如果沒有找到。

## 範例

### \[JavaScript\]

以下範例會移至下一個書籤，如果沒有則顯示訊息。

```javascript
if( !document.selection.NextBookmark() ) {
	alert( "No more bookmarks" );
}
```

## 版本

支援 EmEditor 4.00 或之後的版本。
