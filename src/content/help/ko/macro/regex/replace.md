# Replace 메서드 (Regex 개체)

지정한 문자열에서 정규식을 검색하여 지정한 문자열로 바꿉니다. `Global` 속성이 설정되어 있으면 이 메서드는 문자열에서 가능한 모든 일치 항목을 바꿉니다.

### \[JavaScript\]

```javascript
strResult = reg.Replace( strText, strReplace );
```

### \[VBScript\]

```vbscript
strResult = reg.Replace( strText, strReplace )
```

## 매개 변수

`strText`

정규식을 검색할 문자열을 지정합니다.

`strReplace`

바꿀 문자열을 지정합니다.

## 반환 값

새 문자열을 반환합니다.

## 예시

### \[JavaScript\]

```javascript
re = editor.regex;
re.Engine = eeExFindRegexOnigmo;
re.Pattern = "([A-Z0-9.\%+-]+)@([A-Z0-9.-]+\\\.[A-Z]{2,})";
re.IgnoreCase = true;
re.OnlyWord = false;
strOrg = "The email address is john@test.com."
strNew = re.Replace( strOrg, "\\\\1 at \\\\2" );
if( strOrg != strNew ) {
alert( strNew );
}
```

### \[VBScript\]

```vbscript
Set re = editor.regex
re.Engine = eeExFindRegexOnigmo
re.Pattern = "([A-Z0-9.\%+-]+)@([A-Z0-9.-]+\\.[A-Z]{2,})"
re.IgnoreCase = True
re.OnlyWord = False
strOrg = "The email address is john@test.com."
strNew = re.Replace( strOrg, "\\1 at \\2" )
If strOrg <> strNew Then
alert( strNew )
End If
```

## 버전

EmEditor Professional 버전 15.9 이상에서 지원됩니다.
