# Flags 속성 (Regex 개체)

검색 플래그를 설정하거나 검색합니다. [`IgnoreCase`](ignore_case) 및 [`OnlyWord`](only_word) 속성은 이 값의 eeFindReplaceCase 및 eeFindReplaceOnlyWord 플래그를 변경합니다.

### \[JavaScript\]

```javascript
n = reg.Flags;
reg.Flags = n;
```

### \[VBScript\]

```vbscript
n = reg.Flags
reg.Flags = n
```

## 예시

### \[JavaScript\]

다음 예시는 대/소문자를 구분하여 전체 단어만 찾습니다.

```javascript
re = editor.regex;
re.Flags = eeFindReplaceRegExp | eeFindReplaceCase | eeFindReplaceOnlyWord;
re.Pattern = "IT";
alert( re.Find( "it ITEM IT" ).Item( 0 ).FirstIndex );
```

## 버전

EmEditor Professional 버전 26.1 이상에서 지원됩니다.
