# FuzzyOptions 속성 (Editor 개체)

[`FuzzyOptions` 개체](../fuzzy_options/index)를 검색합니다.

### \[JavaScript\]

```javascript
fo = editor.FuzzyOptions;
```

### \[VBScript\]

```vbscript
Set fo = editor.FuzzyOptions
```

## 예시

### \[JavaScript\]

다음 예시는 다른 문자를 1개만 허용하도록 EmEditor의 유사 일치 옵션을 변경하고 "aple"을 검색합니다.

```javascript
fz = editor.FuzzyOptions;
fz.MaxEditDistance = 1;
fz.Save();
document.selection.StartOfDocument();
document.selection.Find( "aple", eeFindNext, eeExFindFuzzy );
```

## 버전

EmEditor Professional 버전 22.0 이상에서 지원됩니다.
