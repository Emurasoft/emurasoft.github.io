# Color 속성 (HighlightItem 개체)

강조 표시의 색을 아래 번호 중 하나로 지정합니다.

### \[JavaScript\]

```javascript
n = item.Color;
item.Color = n;
```

### \[VBScript\]

```vbscript
n = item.Color
item.Color = n
```

## 참고

값은 다음 중 하나여야 합니다.

|  |  |
| --- | --- |
| -1 | 없음 |
| 0~9 | 강조 표시 (1)~강조 표시 (10) |
| 10 | 비교 - 변경된 줄 |
| 11 | 비교 - 변경된 문자 |
| 12 | 비교 - 추가됨 |
| 13 | 비교 - 삭제됨 |
| 14 | 비교 - 공백 |

## 예시

### \[JavaScript\]

다음 예시는 강조 표시할 첫 번째 단어의 색을 강조 표시 (2)로 변경합니다.

```javascript
cfg = document.Config;
if( cfg.Highlight.List.Count > 0 ) {
	cfg.Highlight.List.Item( 1 ).Color = 1;
	cfg.Save();
}
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
