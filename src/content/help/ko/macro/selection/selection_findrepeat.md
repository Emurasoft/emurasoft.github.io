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

## 참고

커서가 단어의 시작 부분에 있으면 eeFindRepeatWord는 커서 위치의 단어를 먼저 찾습니다. 다음 단어로 이동하려면 이 메서드를 호출하기 전에 단어를 선택하십시오.

문서의 끝에 도달하면 처음부터 계속할지 묻는 메시지가 나타납니다. 이 메시지 없이 검색하려면 [`Find` 메서드](selection_find)에 eeFindReplaceQuiet를 지정하십시오.

## 예시

### \[JavaScript\]

다음 예시는 커서 위치의 단어가 있는 다음 위치로 이동합니다.

```javascript
document.selection.SelectWord();
document.selection.FindRepeat( eeFindRepeatNext | eeFindRepeatWord );
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
