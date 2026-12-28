# FuzzyOptions 개체

이 개체에는 유사 일치 옵션이 들어 있습니다. 이 개체를 가져오려면 [`editor.FuzzyOptions`](../editor/fuzzy_options)를 사용합니다. 옵션을 변경한 후에는 [`Save` 메서드](save)를 호출합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`CharacterRanges`](character_ranges) | [`CharacterRanges` 컬렉션](../character_ranges/index)을 검색하거나 설정합니다. |
| [`Flags`](flags) | 플래그를 설정하거나 검색합니다. |
| [`MaxEditDistance`](max_edit_distance) | 최대 편집 거리를 설정하거나 검색합니다. |
| [`Percent`](percent) | 유사도의 백분율 값을 설정하거나 검색합니다. |

## 메서드

| 메서드 | 설명 |
| --- | --- |
| [`Load`](load) | 앱 데이터 폴더에서 유사 일치 옵션을 로드합니다. |
| [`Reset`](reset) | 유사 일치 옵션을 기본값으로 초기화합니다. |
| [`Save`](save) | 유사 일치 옵션을 앱 데이터 폴더에 저장합니다. |

## 예시

### \[JavaScript\]

다음 예시는 EmEditor가 사용하는 유사 일치 옵션을 표시합니다.

```javascript
fz = editor.FuzzyOptions;
alert( fz.MaxEditDistance + ", " + fz.Percent + "%" );
```

## 버전

EmEditor Professional 버전 22.0 이상에서 지원됩니다.

```{toctree}
:hidden:
:maxdepth: 1
character_ranges
flags
load
max_edit_distance
percent
reset
save
```
