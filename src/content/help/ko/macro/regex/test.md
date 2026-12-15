# Test 메서드 (Regex 개체)

정규식이 지정한 문자열과 일치하는지 테스트합니다.

### \[JavaScript\]

```javascript
b  = reg.Test( strText );
```

### \[VBScript\]

```vbscript
b  = reg.Test( strText )
```

## 매개 변수

`strText`

테스트할 문자열을 지정합니다. 이 문자열은 비워 둘 수 없습니다.

## 반환 값

정규식이 지정한 문자열과 일치하면 True를, 그렇지 않으면 False를 반환합니다.

## 예시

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

## 버전

EmEditor Professional 버전 15.9 이상에서 지원됩니다.
