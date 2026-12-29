# BookmarkCount 属性 (Document 对象)

检索文档中的书签数。

### \[JavaScript\]

```javascript
n = document.BookmarkCount;
```

### \[VBScript\]

```vbscript
n = document.BookmarkCount
```

## 示例

### \[JavaScript\]

下面的示例在当前行设置书签，并显示书签的数量。

```javascript
document.selection.SetBookmark();
alert( document.BookmarkCount );
```

## 版本

支持 EmEditor Professional 17.9 或之后的版本。
