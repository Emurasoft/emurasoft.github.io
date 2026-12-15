# Replace 方法 (Regex 对象)

在指定的字符串中搜索正则表达式，并替换为指定的字符串。如果设置了 `Global` 属性，此方法会替换字符串中所有的匹配。

### \[JavaScript\]

```javascript
strResult = reg.Replace( strText, strReplace );
```

### \[VBScript\]

```vbscript
strResult = reg.Replace( strText, strReplace )
```

## 参数

`strText`

指定要在其中搜索正则表达式的字符串。

`strReplace`

指定要替换为的字符串。

## 返回值

返回新的字符串。

## 示例

### \[JavaScript\]

```javascript
re = editor.regex;
re.Engine = eeExFindRegexOnigmo;
re.Pattern = "([A-Z0-9.%+-]+)@([A-Z0-9.-]+\\.[A-Z]{2,})";
re.IgnoreCase = true;
re.OnlyWord = false;
strOrg = "The email address is john@test.com."
strNew = re.Replace( strOrg, "\\1 at \\2" );
if( strOrg != strNew ) {
alert( strNew );
}
```

### \[VBScript\]

```vbscript
Set re = editor.regex
re.Engine = eeExFindRegexOnigmo
re.Pattern = "([A-Z0-9.%+-]+)@([A-Z0-9.-]+\.[A-Z]{2,})"
re.IgnoreCase = True
re.OnlyWord = False
strOrg = "The email address is john@test.com."
strNew = re.Replace( strOrg, "\1 at \2" )
If strOrg <> strNew Then
alert( strNew )
End If
```

## 版本

支持 EmEditor Professional Version 15.9 或之后的版本。
