# CharacterRanges 속성 (FuzzyOptions 개체)

[`CharacterRanges` 컬렉션](../character_ranges/index)을 검색하거나 설정합니다.

### \[JavaScript\]

```javascript
ranges = obj.CharacterRanges;
obj.CharacterRanges = ranges;
```

### \[VBScript\]

```vbscript
Set ranges = obj.CharacterRanges
obj.CharacterRanges = ranges
```

## 참고

설정하는 값은 [`CharacterRanges` 컬렉션](../character_ranges/index)이어야 합니다. 그렇지 않으면 오류가 발생합니다.

이 속성은 컬렉션의 복사본을 반환합니다. 컬렉션을 변경한 후 이 속성에 다시 할당하고 [`Save` 메서드](save)를 호출하십시오.

## 버전

EmEditor Professional 버전 22.0 이상에서 지원됩니다.
