# ExFlags 속성 (Filter 개체)

다음 값의 조합을 지정합니다.

|  |  |
| --- | --- |
| eeExFindBookmarkedOnly | 책갈피가 설정된 줄만 일치시킵니다. 이 플래그는 eeExFindUnbookmarkedOnly와 함께 사용할 수 없습니다. |
| eeExFindCrLf | 개행 문자가 CR 및 LF인 줄과 일치시킵니다. 이 플래그는 eeExFindMatchNL과 함께 사용해야 합니다. |
| eeExFindCrOnly | 개행 문자가 CR만인 줄과 일치시킵니다. 이 플래그는 eeExFindMatchNL과 함께 사용해야 합니다. |
| eeExFindFuzzy | 유사 일치를 사용합니다. |
| eeExFindLfOnly | 개행 문자가 LF만인 줄과 일치시킵니다. 이 플래그는 eeExFindMatchNL과 함께 사용해야 합니다. |
| eeExFindLinkFile | `Value` 속성이 줄 바꿈으로 구분된 여러 검색 문자열을 포함하는 연결 파일의 경로임을 지정합니다. |
| eeExFindMatchNL | 지정한 개행 문자와 일치시킵니다. 이 플래그는 eeExFindCrLf, eeExFindCrOnly, eeExFindLfOnly 및/또는 eeExFindNLOthers와 함께 사용해야 합니다. |
| eeExFindNLOthers | 개행 문자가 없는 줄과 일치시킵니다. 이러한 줄에는 파일의 마지막 줄과, 개행 문자 없이 다음 줄로 이어지는 매우 긴 줄이 포함됩니다. 이 플래그는 eeExFindMatchNL과 함께 사용해야 합니다. |
| eeExFindNumberRange | [숫자 범위 식](../../howto/search/number_range_syntax)과 일치시킵니다. 이 플래그는 eeFindReplaceEscSeq 또는 eeFindReplaceRegExp와 함께 사용할 수 없습니다. |
| eeExFindUnbookmarkedOnly | 책갈피가 설정되지 않은 줄만 일치시킵니다. 이 플래그는 eeExFindBookmarkedOnly와 함께 사용할 수 없습니다. |
| eeExFilterBegin | 시작 필터를 지정합니다. 이 플래그는 eeExFilterEnd와 함께 사용할 수 없습니다. |
| eeExFilterEnd | 종료 필터를 지정합니다. 이 플래그는 eeExFilterBegin과 함께 사용할 수 없습니다. |

### \[JavaScript\]

```javascript
flags = item.ExFlags;
item.ExFlags = flags;
```

### \[VBScript\]

```vbscript
n = item.ExFlags
item.ExFlags = n
```

## 예시

### \[JavaScript\]

다음 예시는 20 이상의 숫자가 있는 줄만 표시합니다.

```javascript
fs = document.filters;
fs.Clear();
fs.Add( "[20,)", true );
fs.Item( 1 ).ExFlags = eeExFindNumberRange;
document.filters = fs;
```

## 버전

EmEditor Professional 버전 19.9 이상에서 지원됩니다.
