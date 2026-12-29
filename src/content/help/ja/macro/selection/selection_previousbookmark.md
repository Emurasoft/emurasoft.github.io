# PreviousBookmark メソッド (Selection オブジェクト)

開いている文書の前のブックマークへ移動します。

### \[JavaScript\]

```javascript
bFound = document.selection.PreviousBookmark();
```

### \[VBScript\]

```vbscript
bFound = document.selection.PreviousBookmark
```

## 戻り値

前のブックマークが見つかると true を返します。見つからない場合は false を返します。

## 例

### \[JavaScript\]

次の例では、前のブックマークに移動します。前のブックマークがない場合は、最後のブックマークに移動します。

```javascript
if( !document.selection.PreviousBookmark() ) {
	document.selection.EndOfDocument();
	document.selection.PreviousBookmark();
}
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。
