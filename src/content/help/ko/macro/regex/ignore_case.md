# IgnoreCase 속성 (Regex 개체)

정규식이 대/소문자를 무시하는지 여부를 설정하거나 검색합니다.

### \[JavaScript\]

```javascript
b = reg.IgnoreCase;
reg.IgnoreCase = b;
```

### \[VBScript\]

```vbscript
b = reg.IgnoreCase
reg.IgnoreCase = b
```

## 예시

### \[JavaScript\]

다음 예시는 대/소문자를 무시하므로 true를 표시합니다.

```javascript
re = editor.regex;
re.Pattern = "Apple";
re.IgnoreCase = true;
alert( re.Test( "apple" ) );
```

## 버전

EmEditor Professional 버전 15.9 이상에서 지원됩니다.
