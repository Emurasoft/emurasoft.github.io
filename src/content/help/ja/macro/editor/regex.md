# regex プロパティ (Editor オブジェクト)

[Regex オブジェクト](../regex/index) を取得します。

### \[JavaScript\]

```javascript
reg = editor.regex;
```

### \[VBScript\]

```vbscript
Set reg = editor.regex
```

## 例

### \[JavaScript\]

次の例では、最初の行にある最初の数値を表示します。

```javascript
re = editor.regex;
re.Pattern = "\\d+";
m = re.Find( document.GetLine( 1 ) );
if( m ) {
	alert( m.Item( 0 ).Value );
}
```

## バージョン

EmEditor Professional Version 15.9 以上で利用できます。
