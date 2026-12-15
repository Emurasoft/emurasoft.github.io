# FindRepeat 메서드 (Selection 개체)

같은 문자열에 대한 이전 검색을 반복합니다.

### \[JavaScript\]

```javascript
bFound = document.selection.FindRepeat( nFlags );
```

### \[VBScript\]

```vbscript
bFound = document.selection.FindRepeat( nFlags )
```

## 매개 변수

`nFlags`

다음 값의 조합을 지정합니다.

|     |     |
| --- | --- |
| eeFindRepeatNext | 커서 위치에서 아래쪽으로 검색합니다. |
| eeFindRepeatPrevious | 커서 위치에서 위쪽으로 검색합니다. |
| eeFindRepeatWord | 선택 영역이 비어 있으면 커서 위치의 단어를 검색합니다. |

## 반환 값

문자열을 찾으면 true를, 찾지 못하면 false를 반환합니다.

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
