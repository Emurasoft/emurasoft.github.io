# BookmarkCount プロパティ (Document オブジェクト)

文書内のブックマークの数を取得します。

### \[JavaScript\]

```javascript
n = document.BookmarkCount;
```

### \[VBScript\]

```vbscript
n = document.BookmarkCount
```

## 例

### \[JavaScript\]

次の例では、カーソルのある行にブックマークを設定し、ブックマークの数を表示します。

```javascript
document.selection.SetBookmark();
alert( document.BookmarkCount );
```

## バージョン

EmEditor Professional Version 17.9 以上で利用できます。
