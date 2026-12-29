# OnlyWord プロパティ (Regex オブジェクト)

正規表現が単語全体に一致するかどうかを設定または取得します。

### \[JavaScript\]

```javascript
b = reg.OnlyWord;
reg.OnlyWord = b;
```

### \[VBScript\]

```vbscript
b = reg.OnlyWord
reg.OnlyWord = b
```

## 例

### \[JavaScript\]

次の例では、「apple」ではなく、単語「app」を検索します。2 番目の単語の位置である 6 が表示されます。

```javascript
re = editor.regex;
re.Pattern = "app";
re.OnlyWord = true;
m = re.Find( "apple app" );
alert( m.Item( 0 ).FirstIndex );
```

## バージョン

EmEditor Professional Version 15.9 以上で利用できます。
