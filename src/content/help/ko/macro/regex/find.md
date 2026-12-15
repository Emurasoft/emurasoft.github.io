# Find 메서드 (Regex 개체)

지정한 문자열에서 정규식을 검색하고, 일치 항목이 있으면 [`Matches` 컬렉션](../matches/index)을 반환합니다. `Global` 속성이 설정되어 있으면 같은 매개 변수로 이 메서드를 반복하여 여러 일치 항목을 검색할 수 있습니다.

### \[JavaScript\]

```javascript
match  = reg.Find( strText );
```

### \[VBScript\]

```vbscript
Set match  = reg.Find( strText )
```

## 매개 변수

`strText`

정규식을 검색할 문자열을 지정합니다.

## 반환 값

지정한 문자열에 정규식과 일치하는 부분이 있으면 [Matches 컬렉션](../matches/index)을 반환합니다. 일치 항목이 없으면 이 함수는 null을 반환합니다.

## 예시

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

## 버전

EmEditor Professional 버전 15.9 이상에서 지원됩니다.
