# Length プロパティ (Match オブジェクト)

マッチした文字列の長さを返します。

### \[JavaScript\]

```javascript
l = m.Length;
```

### \[VBScript\]

```vbscript
l = m.Length
```

## 例

### \[JavaScript\]

次の例では、最初の行にある最初の数値を選択します。

```javascript
re = editor.regex;
re.Pattern = "\\d+";
m = re.Find( document.GetLine( 1 ) );
if( m ) {
	x = m.Item( 0 ).FirstIndex + 1;
	document.selection.SetActivePoint( eePosLogical, x, 1 );
	document.selection.SetActivePoint( eePosLogical, x + m.Item( 0 ).Length, 1, true );
}
```

## バージョン

EmEditor Professional Version 15.9 以上で利用できます。
