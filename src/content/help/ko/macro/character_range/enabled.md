# Enabled 속성 (CharacterRange 개체)

유사 일치에서 이 항목을 사용할지 여부를 지정합니다.

### \[JavaScript\]

```javascript
b = item.Enabled;
item.Enabled = b;
```

### \[VBScript\]

```vbscript
b = item.Enabled
item.Enabled = b
```

## 예시

### \[JavaScript\]

다음 예시는 유사 일치 옵션의 마지막 항목을 끄고 목록에는 남겨 둡니다.

```javascript
fz = editor.FuzzyOptions;
ranges = fz.CharacterRanges;
if( ranges.Count > 0 ) {
	ranges.Item( ranges.Count - 1 ).Enabled = false;
	fz.CharacterRanges = ranges;
	fz.Save();
}
```

## 버전

EmEditor Professional 버전 22.0 이상에서 지원됩니다.
