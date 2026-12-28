# Count プロパティ (Selection オブジェクト)

現在の文書中にある選択の個数を返します。複数選択モードでない場合には、通常選択が存在していても、常に 0 を返します。

### \[JavaScript\]

```javascript
NumOfSelections = document.selection.Count;
```

### \[VBScript\]

```vbscript
NumOfSelections = document.selection.Count
```

## 例

### \[JavaScript\]

次の例では、すべての「apple」を選択し、各選択範囲の行番号を表示します。

```javascript
document.selection.Find( "apple", eeFindSelectAll );
str = "";
for( i = 1; i <= document.selection.Count; i++ ) {
	str += document.selection.GetTopPointY( eePosLogical, i ) + "\r\n";
}
alert( str );
```

## バージョン

EmEditor Professional Version 13 以上で利用できます。
