# writeln メソッド (OutputBar オブジェクト)

アウトプット バーに文字列と改行コードを追加します。

### \[JavaScript\]

```javascript
OutputBar.writeln( str );
```

### \[VBScript\]

```vbscript
OutputBar.writeln str
```

## パラメーター

`str`

追加する文字列を指定します。

## 例

### \[JavaScript\]

次の例では、「apple」を含む行を、行番号を付けて書き込みます。

```javascript
OutputBar.Visible = true;
OutputBar.Clear();
for( y = 1; y <= document.GetLines(); y++ ) {
	if( document.GetLine( y ).indexOf( "apple" ) >= 0 ) {
		OutputBar.writeln( y + ": " + document.GetLine( y ) );
	}
}
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
