# Test メソッド (Regex オブジェクト)

文字列全体が正規表現に一致するかどうかをテストします。

### \[JavaScript\]

```javascript
b = reg.Test( strText );
```

### \[VBScript\]

```vbscript
b = reg.Test( strText )
```

## パラメーター

`strText`

テストする文字列を指定します。この文字列を空にすることはできません。

## 戻り値

正規表現が指定する文字列にマッチすると True を返します。そうでなければ False を返します。

## 解説

このメソッドは、正規表現が文字列全体に一致する場合にだけ True を返します。たとえば、`\d+` は「10」には一致しますが、「apple 10」には一致しません。文字列の一部を検索するには、[`Find` メソッド](find)を使用します。このメソッドは、一致する文字列がない場合に null を返します。

## 例

### \[JavaScript\]

```javascript
re = editor.regex;
re.Engine = eeExFindRegexOnigmo;
re.Pattern = "^[A-Z0-9.%+-]+@[A-Z0-9.-]+\\.[A-Z]{2,}$";
re.IgnoreCase = true;
b = re.Test( "john@test.com" );
if( b ) alert( "the regular expression matched" );
```

### \[VBScript\]

```vbscript
Set re = editor.regex
re.Engine = eeExFindRegexOnigmo
re.Pattern = "^[A-Z0-9.%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$"
re.IgnoreCase = True
b = re.Test( "john@test.com" )
If b Then alert( "the regular expression matched" )
```

## バージョン

EmEditor Professional Version 15.9 以上で利用できます。
