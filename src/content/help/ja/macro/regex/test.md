# Test メソッド (Regex オブジェクト)

正規表現が指定する文字列にマッチするかどうかをテストします。

### \[JavaScript\]

```javascript
b  = reg.Test( strText );
```

### \[VBScript\]

```vbscript
b  = reg.Test( strText )
```

## パラメーター

`strText`

テストする文字列を指定します。この文字列を空にすることはできません。

## 戻り値

正規表現が指定する文字列にマッチすると True を返します。そうでなければ False を返します。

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
