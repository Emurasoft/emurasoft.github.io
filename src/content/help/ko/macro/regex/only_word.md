# OnlyWord 속성 (Regex 개체)

정규식이 단어 단위로만 일치하는지 여부를 설정하거나 검색합니다.

### \[JavaScript\]

```javascript
b = reg.OnlyWord;
reg.OnlyWord = b;
```

### \[VBScript\]

```vbscript
b = reg.OnlyWord
reg.OnlyWord = b
```

## 예시

### \[JavaScript\]

다음 예시는 "app"이라는 단어를 찾지만 "apple"은 찾지 않습니다. 두 번째 단어의 위치인 6을 표시합니다.

```javascript
re = editor.regex;
re.Pattern = "app";
re.OnlyWord = true;
m = re.Find( "apple app" );
alert( m.Item( 0 ).FirstIndex );
```

## 버전

EmEditor Professional 버전 15.9 이상에서 지원됩니다.
