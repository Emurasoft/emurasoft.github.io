# Item プロパティ (Matches コレクション)

指定したインデックスの [Match オブジェクト](../match/index) を取得します。

### \[JavaScript\]

```javascript
item = list.Item( Index );
```

### \[VBScript\]

```vbscript
Set item = list.Item( Index )
```

## パラメーター

`Index`

アイテムのインデックスを 0 から始まる整数として指定します。Item(0) は一致した全体 (後方参照 0) を、Item(1) は後方参照 1 を返します。

## 例

### \[JavaScript\]

次の例では、一致した文字列全体を表示し、続いて、括弧で囲んだ各部分に一致した文字列を表示します。

```javascript
re = editor.regex;
re.Pattern = "(\\w+) (\\d+)";
m = re.Find( document.GetLine( 1 ) );
for( i = 0; i < m.Count; i++ ) {
	alert( m.Item( i ).Value );
}
```

## バージョン

EmEditor Professional Version 15.9 以上で利用できます。
