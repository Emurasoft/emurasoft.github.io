# CharacterRange 개체

이 개체는 유사 일치 옵션에 있는 문자 범위 또는 문자열 중 하나입니다. 이 개체를 가져오려면 [`CharacterRanges` 컬렉션](../character_ranges/index)을 사용합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`CharRange`](char_range) | 개체가 문자 범위(true)인지 문자열(false)인지 지정합니다. |
| [`Enabled`](enabled) | 개체를 사용할지 여부를 나타내는 플래그를 지정합니다. |
| [`Find`](find) | 개체가 문자열인 경우 검색할 문자열을 지정합니다. |
| [`Max`](max) | 개체의 최대 문자를 지정합니다. |
| [`Min`](min) | 개체의 최소 문자를 지정합니다. |
| [`Properties`](properties) | 개체의 Unicode 스크립트 및/또는 Unicode 일반 범주 속성을 나타내는 문자열을 지정합니다. |
| [`TreatAs`](treat_as) | 지정된 범위를 대신할 문자열을 지정합니다. 빈 문자열을 지정하면 유사 일치에 사용할 때 지정된 범위가 무시됩니다. |

## 버전

EmEditor Professional 버전 22.0 이상에서 지원됩니다.

```{toctree}
:hidden:
:maxdepth: 1
char_range
enabled
find
max
min
properties
treat_as
```
