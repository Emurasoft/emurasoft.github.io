# Global プロパティ (Regex オブジェクト)

`Find` が前回一致した位置から検索を続けるかどうか、および `Replace` が一致するすべての文字列を置換するかどうかを、設定または取得します。既定値は false です。

### \[JavaScript\]

```javascript
b = reg.Global;
reg.Global = b;
```

### \[VBScript\]

```vbscript
b = reg.Global
reg.Global = b
```

## 例

### \[JavaScript\]

次の例では、最初の行のすべての数字を表示します。Global が true の場合、Find メソッドは、前回一致した文字列の末尾から検索を開始します。

```javascript
re = editor.regex;
re.Pattern = "\\d+";
re.Global = true;
str = document.GetLine( 1 );
while( m = re.Find( str ) ) {
	alert( m.Item( 0 ).Value );
}
```

## バージョン

EmEditor Professional Version 15.9 以上で利用できます。
