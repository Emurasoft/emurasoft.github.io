# AddCharacterRange 메서드 (CharacterRanges 컬렉션)

유사 일치에서 다른 문자열로 취급할 문자 범위를 추가합니다.

### \[JavaScript\]

```javascript
list.AddCharacterRange( nMin, nMax, sProperties, sTreatAs );
```

### \[VBScript\]

```vbscript
list.AddCharacterRange nMin, nMax, sProperties, sTreatAs
```

## 매개 변수

`nMin`

범위의 최소 문자를 지정합니다. 값은 0에서 0x10FFFF 사이여야 하며, `sProperties`만 사용하는 경우에는 -1이어야 합니다. `nMin`이 `nMax`보다 크면 오류가 발생합니다.

`nMax`

범위의 최대 문자를 지정합니다. 값은 0에서 0x10FFFF 사이여야 하며, `sProperties`만 사용하는 경우에는 -1이어야 합니다.

`sProperties`

Unicode 스크립트 및/또는 Unicode 일반 범주 속성을 나타내는 문자열을 지정합니다.

`sTreatAs`

지정된 범위를 대신할 문자열을 지정합니다. 빈 문자열을 지정하면 지정된 범위가 무시됩니다.

## 예시

### \[JavaScript\]

다음 예시는 유사 일치에서 U+2010부터 U+2015까지의 하이픈과 대시를 무시하게 합니다.

```javascript
fz = editor.FuzzyOptions;
ranges = fz.CharacterRanges;
ranges.AddCharacterRange( 0x2010, 0x2015, "", "" );
fz.CharacterRanges = ranges;
fz.Save();
```

## 버전

EmEditor Professional 버전 22.0 이상에서 지원됩니다.
