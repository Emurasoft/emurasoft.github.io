# NextBookmark メソッド (Selection オブジェクト)

開いている文書の次のブックマークに移動します。

### \[JavaScript\]

```javascript
bFound = document.selection.NextBookmark();
```

### \[VBScript\]

```vbscript
bFound = document.selection.NextBookmark
```

## 戻り値

次のブックマークが見つかると true を返します。見つからない場合は false を返します。

## 例

### \[JavaScript\]

次の例では、次のブックマークに移動します。次のブックマークがない場合は、メッセージを表示します。

```javascript
if( !document.selection.NextBookmark() ) {
	alert( "No more bookmarks" );
}
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。
