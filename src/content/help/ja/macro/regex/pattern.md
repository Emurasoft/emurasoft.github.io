# Pattern プロパティ (Regex オブジェクト)

正規表現を設定または取得します。

### \[JavaScript\]

```javascript
s = reg.Pattern;
reg.Pattern = s;
```

### \[VBScript\]

```vbscript
s = reg.Pattern
reg.Pattern = s
```

## 例

### \[JavaScript\]

次の例では、最初の行に数値が含まれている場合にメッセージを表示します。

```javascript
re = editor.regex;
re.Pattern = "\\d+";
if( re.Find( document.GetLine( 1 ) ) ) {
	alert( "The line contains a number." );
}
```

## バージョン

EmEditor Professional Version 15.9 以上で利用できます。
