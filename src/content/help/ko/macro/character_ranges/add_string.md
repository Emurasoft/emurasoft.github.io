# AddString 메서드 (CharacterRanges 컬렉션)

유사 일치에서 다른 문자열로 취급할 문자열을 추가합니다.

### \[JavaScript\]

```javascript
list.AddString( sFind, sTreatAs );
```

### \[VBScript\]

```vbscript
list.AddString sFind, sTreatAs
```

## 매개 변수

`sFind`

검색할 문자열을 지정합니다. 이 문자열은 비워 둘 수 없습니다.

`sTreatAs`

검색할 문자열을 대신할 문자열을 지정합니다. 빈 문자열을 지정하면 검색할 문자열이 무시됩니다.

## 예시

### \[JavaScript\]

다음 예시는 유사 일치에서 "&"와 "and"를 같은 것으로 취급하게 합니다.

```javascript
fz = editor.FuzzyOptions;
ranges = fz.CharacterRanges;
ranges.AddString( "&", "and" );
fz.CharacterRanges = ranges;
fz.Save();
```

## 버전

EmEditor Professional 버전 22.0 이상에서 지원됩니다.
