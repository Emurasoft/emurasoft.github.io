# NextBookmark 方法 (Selection 对象)

移动到文档中的下一个书签处。

### \[JavaScript\]

```javascript
bFound = document.selection.NextBookmark();
```

### \[VBScript\]

```vbscript
bFound = document.selection.NextBookmark
```

## 返回值

返回 true 如果下一个书签被找到；返回 false 如果没有找到。

## 示例

### \[JavaScript\]

下面的示例转到下一个书签；如果没有书签，则显示一条消息。

```javascript
if( !document.selection.NextBookmark() ) {
	alert( "No more bookmarks" );
}
```

## 版本

支持 EmEditor 4.00 或之后的版本。
