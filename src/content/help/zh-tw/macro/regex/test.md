# Test 方法 (Regex 物件)

測試整個字串是否與規則運算式相符。

### \[JavaScript\]

```javascript
b = reg.Test( strText );
```

### \[VBScript\]

```vbscript
b = reg.Test( strText )
```

## 參數

`strText`

指定一個要測試的字串。此字串不能為空。

## 返回值

如果規則運算式與指定的字串相符，則返回 True，否則返回 False。

## 備註

只有規則運算式與整個字串相符時，此方法才會返回 True。例如，`\d+` 與「10」相符，但與「apple 10」不相符。若要尋找字串的一部分，請使用 [`Find` 方法](find)。如果沒有符合的項目，該方法會返回 null。

## 範例

### \[JavaScript\]

```javascript
re = editor.regex;
re.Engine = eeExFindRegexOnigmo;
re.Pattern = "^[A-Z0-9.%+-]+@[A-Z0-9.-]+\\.[A-Z]{2,}$";
re.IgnoreCase = true;
b = re.Test( "john@test.com" );
if( b ) alert( "規則運算式符合" );
```

### \[VBScript\]

```vbscript
Set re = editor.regex
re.Engine = eeExFindRegexOnigmo
re.Pattern = "^[A-Z0-9.%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$"
re.IgnoreCase = True
b = re.Test( "john@test.com" )
If b Then alert( "規則運算式符合" )
```

## 版本

支援 EmEditor Professional Version 15.9 或之後的版本。
