# Test 方法 (Regex 对象)

测试整个字符串是否与正则表达式匹配。

### \[JavaScript\]

```javascript
b = reg.Test( strText );
```

### \[VBScript\]

```vbscript
b = reg.Test( strText )
```

## 参数

`strText`

指定一个要测试的字符串。此字符串不能为空。

## 返回值

如果正则表达式与指定的字符串匹配，则返回 True，否则返回 False。

## 备注

只有当正则表达式与整个字符串匹配时，此方法才返回 True。例如，`\d+` 与 "10" 匹配，但与 "apple 10" 不匹配。要查找字符串中的一部分，请使用 [`Find` 方法](find)；如果没有匹配项，该方法会返回 null。

## 示例

### \[JavaScript\]

```javascript
re = editor.regex;
re.Engine = eeExFindRegexOnigmo;
re.Pattern = "^[A-Z0-9.%+-]+@[A-Z0-9.-]+\\.[A-Z]{2,}$";
re.IgnoreCase = true;
b = re.Test( "john@test.com" );
if( b ) alert( "正则表达式匹配" );
```

### \[VBScript\]

```vbscript
Set re = editor.regex
re.Engine = eeExFindRegexOnigmo
re.Pattern = "^[A-Z0-9.%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$"
re.IgnoreCase = True
b = re.Test( "john@test.com" )
If b Then alert( "正则表达式匹配" )
```

## 版本

支持 EmEditor Professional Version 15.9 或之后的版本。
