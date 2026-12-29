# Fuzzy プロパティ (Regex オブジェクト)

あいまい一致のフラグを設定または取得します。この特別なフラグは、あいまい一致を使用し、正規表現を無効にします。正規表現とあいまい一致と組み合わせることはできません。このプロパティを設定すると、 [Engine プロパティ](engine) と [SeparateCrLf プロパティ](separate_cr_lf) は無視されます。

### \[JavaScript\]

```javascript
b = reg.Fuzzy;
reg.Fuzzy = b;
```

### \[VBScript\]

```vbscript
b = reg.Fuzzy
reg.Fuzzy = b
```

## 例

### \[JavaScript\]

次の例では、入力ミスのある単語を検索します。

```javascript
re = editor.regex;
re.Fuzzy = true;
re.Pattern = "banana";
m = re.Find( "one bannana" );
if( m ) {
	alert( m.Item( 0 ).Value );
}
```

## バージョン

EmEditor Professional Version 22.0 以上で利用できます。
