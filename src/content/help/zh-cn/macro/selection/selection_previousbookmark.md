# PreviousBookmark 方法 (Selection 对象)

移动到文档中的上一个书签处。

### \[JavaScript\]

```javascript
bFound = document.selection.PreviousBookmark();
```

### \[VBScript\]

```vbscript
bFound = document.selection.PreviousBookmark
```

## 返回值

返回 true 如果上一个书签被找到；返回 false 如果没有找到。

## 示例

### \[JavaScript\]

下面的示例转到上一个书签；如果上方没有书签，则转到最后一个书签。

```javascript
if( !document.selection.PreviousBookmark() ) {
	document.selection.EndOfDocument();
	document.selection.PreviousBookmark();
}
```

## 版本

支持 EmEditor 4.00 或之后的版本。
