# Filter 개체

이 개체는 필터의 조건 중 하나입니다. 이 개체를 가져오려면 [`Filters` 컬렉션](../filters/index)을 사용합니다. [줄 필터링 (튜토리얼)](../tutorial/tutorial_filter)도 참조하십시오.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`Begin`](begin) | 각 줄에서 검색할 부분의 첫 번째 문자를 지정합니다. 줄의 첫 번째 문자는 1입니다. 값이 0이면 각 줄의 마지막 몇 글자만 검색하며, [`End`](end)에는 그 글자 수에 1을 더한 값을 지정합니다. [`Column`](column) 속성이 -1일 때만 사용됩니다. |
| [`Column`](column) | 검색할 위치를 지정합니다. CSV 열을 검색하려면 열 번호를, 줄 전체를 검색하려면 0을, [`Begin`](begin) 속성과 [`End`](end) 속성 사이의 부분을 검색하려면 -1을 지정합니다. |
| [`Enabled`](enabled) | 이 필터가 켜져 있는지 여부를 지정합니다. |
| [`End`](end) | 각 줄에서 검색할 부분의 바로 다음 문자를 지정하거나, 줄의 끝까지 검색하려면 0을 지정합니다. 지정한 문자 자체는 검색하지 않습니다. [`Column`](column) 속성이 -1일 때만 사용됩니다. |
| [`ExFlags`](exflags) | 플래그의 조합을 지정합니다. |
| [`Flags`](flags) | 플래그의 조합을 지정합니다. |
| [`Replace`](replace) | 찾은 문자열을 대신할 문자열을 지정합니다. [`BatchReplace`](../selection/batch_replace) 및 [`BatchReplaceInFiles`](../editor/editor_batchreplaceinfiles) 메서드에서 사용합니다. |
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
