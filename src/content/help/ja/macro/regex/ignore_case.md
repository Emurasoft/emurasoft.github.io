# IgnoreCase プロパティ (Regex オブジェクト)

正規表現が大文字と小文字を区別しないかどうかを設定または取得します。

### \[JavaScript\]

```javascript
b = reg.IgnoreCase;
reg.IgnoreCase = b;
```

### \[VBScript\]

```vbscript
b = reg.IgnoreCase
reg.IgnoreCase = b
```

## 例

### \[JavaScript\]

次の例では、大文字と小文字を区別しないため、true が表示されます。

```javascript
re = editor.regex;
re.Pattern = "Apple";
re.IgnoreCase = true;
alert( re.Test( "apple" ) );
```

## バージョン

EmEditor Professional Version 15.9 以上で利用できます。
