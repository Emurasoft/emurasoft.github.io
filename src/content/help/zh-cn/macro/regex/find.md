# Find 方法 (Regex 对象)

在指定的字符串中搜索正则表达式，如果找到匹配，则返回 [`Matches` 集合](../matches/index)。如果设置了 `Global` 属性，可以用相同的参数重复调用此方法来检索多个匹配。

### \[JavaScript\]

```javascript
match = reg.Find( strText );
```

### \[VBScript\]

```vbscript
Set match = reg.Find( strText )
```

## 参数

`strText`

指定要在其中搜索正则表达式的字符串。

## 返回值

如果指定的字符串包含匹配项，则返回 [`Matches` 集合](../matches/index)。如果没有找到匹配，则返回 null。

## 示例

### \[JavaScript\]

```javascript
re = editor.regex;
re.Engine = eeExFindRegexOnigmo;
re.Pattern = "[A-Z0-9.%+-]+@[A-Z0-9.-]+\\.[A-Z]{2,}";
re.IgnoreCase = true;
re.OnlyWord = false;
matches = re.Find( "The email address is john@test.com." );
if( matches ) {
match = matches.Item(0);
alert( "Found: FirstIndex = " + match.FirstIndex + " , Length = " + match.Length + ", Value = " + match.Value );
}
```

### \[VBScript\]

```vbscript
Set re = editor.regex
re.Engine = eeExFindRegexOnigmo
re.Pattern = "[A-Z0-9.%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}"
re.IgnoreCase = True
re.OnlyWord = False
Set matches = re.Find( "The email address is john@test.com." )
If Not matches Is Nothing Then
Set match = matches.Item(0)
alert( "Found: FirstIndex = " & match.FirstIndex & " , Length = " & match.Length & ", Value = " & match.Value )
End If
```

## 版本

支持 EmEditor Professional Version 15.9 或之后的版本。
