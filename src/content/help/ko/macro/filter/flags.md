# Flags 속성 (Filter 개체)

다음 값의 조합을 지정합니다.

|  |  |
| --- | --- |
| eeFindLogicalOr | 필터의 수준이 여러 개인 경우 이전 수준에 대한 논리합(논리 OR)을 지정합니다. |
| eeFindNegative | 필터 도구 모음을 표시하고 지정한 문자열과 일치하는 줄을 제외합니다. |
| eeFindReplaceCase | 대/소문자를 구분합니다. |
| eeFindReplaceEscSeq | 이스케이프 시퀀스를 사용합니다. eeFindReplaceRegExp와 함께 사용할 수 없습니다. |
| eeFindReplaceOnlyWord | 단어 단위로만 일치시킵니다. |
| eeFindReplaceRegExp | 검색 문자열에 정규식을 사용합니다. eeFindReplaceEscSeq와 함께 사용할 수 없습니다. |
| eeFindWholeString | 문자열 전체가 일치하는 경우만 찾습니다. |

### \[JavaScript\]

```javascript
flags = item.Flags;
item.Flags = flags;
```

### \[VBScript\]

```vbscript
n = item.Flags
item.Flags = n
```

## 예시

### \[JavaScript\]

다음 예시는 첫 번째 필터가 일치하는 줄을 표시하는 대신 숨기게 합니다.

```javascript
fs = document.filters;
fs.Item( 1 ).Flags = fs.Item( 1 ).Flags | eeFindNegative;
document.filters = fs;
```

## 버전

EmEditor Professional 버전 16.0 이상에서 지원됩니다.
