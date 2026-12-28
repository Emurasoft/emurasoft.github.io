# filters 속성 (Editor 개체)

[Filters 컬렉션](../filters/index)을 검색합니다.

### \[JavaScript\]

```javascript
f = editor.filters;
```

### \[VBScript\]

```vbscript
Set f = editor.filters
```

## 예시

### \[JavaScript\]

다음 예시는 두 문자열을 한 번에 바꿉니다.

```javascript
fs = editor.filters;
fs.AddReplace( "apple", "orange", eeFindReplaceCase );
fs.AddReplace( "banana", "lemon", eeFindReplaceCase );
document.selection.BatchReplace( fs, eeReplaceAll );
```

## 버전

EmEditor Professional 버전 19.9 이상에서 지원됩니다.
