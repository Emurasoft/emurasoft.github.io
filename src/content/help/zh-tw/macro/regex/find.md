# Find 方法 (Regex 對象)

在指定的字串中搜尋規則運算式，如果找到符合的項目，則返回 [`Matches` 集合](../matches/index)。如果設定了 `Global` 屬性，可以用相同的參數重複呼叫此方法來檢索多個符合的項目。

### \[JavaScript\]

```javascript
match = reg.Find( strText );
```

### \[VBScript\]

```vbscript
Set match = reg.Find( strText )
```

## 參數

`strText`

指定要在其中搜尋規則運算式的字串。

## 返回值

如果指定的字串包含符合的項目，則返回 [`Matches` 集合](../matches/index)。如果沒有找到符合的項目，則返回 null。

## 範例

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

支援 EmEditor Professional Version 15.9 或之後的版本。
