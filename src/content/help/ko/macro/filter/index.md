# Filter 개체

이 개체는 필터의 조건 중 하나입니다. 이 개체를 가져오려면 [`Filters` 컬렉션](../filters/index)을 사용합니다. [줄 필터링 (튜토리얼)](../tutorial/tutorial_filter)도 참조하십시오.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`Begin`](begin) | 검색할 텍스트의 열 시작 인덱스(논리 문자 단위)를 지정하거나, 텍스트의 마지막 부분을 세어 `End`로 지정하려면 0을 지정합니다. 이 필드를 사용하려면 `Column` 속성이 -1이어야 합니다. |
| [`Column`](column) | 검색할 텍스트 열의 인덱스를 1부터 시작하는 값으로 지정합니다. 줄 전체를 검색하려면 0을 지정하고, 텍스트의 시작과 끝을 문자 단위로 `Begin` 및 `End` 속성에 지정하려면 -1을 지정합니다. |
| [`Enabled`](enabled) | 개체를 사용할지 여부를 나타내는 플래그를 지정합니다. |
| [`End`](end) | 검색할 텍스트의 열 끝 인덱스(논리 문자 단위)를 지정하거나, 나머지 텍스트 전체를 검색하려면 0을 지정합니다. 이 필드를 사용하려면 `Column` 속성이 -1이어야 합니다. |
| [`ExFlags`](exflags) | 플래그의 조합을 지정합니다. |
| [`Flags`](flags) | 플래그의 조합을 지정합니다. |
| [`Replace`](replace) | 바꿀 문자열을 지정합니다. |
| [`Value`](value) | 검색할 문자열을 지정합니다. |

## 버전

EmEditor Professional 버전 16.0 이상에서 지원됩니다.

```{toctree}
:hidden:
:maxdepth: 1
begin
column
enabled
end
exflags
flags
replace
value
```
