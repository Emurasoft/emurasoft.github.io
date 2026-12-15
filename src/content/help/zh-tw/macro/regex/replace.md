# Replace 方法 (Regex 對象)

在指定的字串中搜尋規則運算式，並取代為指定的字串。如果設定了 `Global` 屬性，此方法會取代字串中所有符合的項目。

### \[JavaScript\]

```javascript
strResult = reg.Replace( strText, strReplace );
```

### \[VBScript\]

```vbscript
strResult = reg.Replace( strText, strReplace )
```

## 參數

`strText`

指定要在其中搜尋規則運算式的字串。

`strReplace`

指定要取代為的字串。

## 返回值

返回新的字串。

## 範例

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

支援 EmEditor Professional Version 15.9 或之後的版本。
