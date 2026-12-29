# Clear 메서드 (CharacterRanges 컬렉션)

컬렉션의 모든 항목을 제거합니다.

### \[JavaScript\]

```javascript
list.Clear();
```

### \[VBScript\]

```vbscript
list.Clear
```

## 예시

### \[JavaScript\]

다음 예시는 모든 항목을 제거하고 하나만 추가합니다.

```javascript
fz = editor.FuzzyOptions;
ranges = fz.CharacterRanges;
ranges.Clear();
ranges.AddString( "&", "and" );
fz.CharacterRanges = ranges;
fz.Save();
```

## 버전

EmEditor Professional 버전 22.0 이상에서 지원됩니다.
