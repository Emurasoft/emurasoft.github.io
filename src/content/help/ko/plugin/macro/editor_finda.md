# Editor\_FindA

ANSI 문자열을 검색합니다. 이 인라인 함수는 더 이상 사용되지 않습니다. 새 플러그 인에서는 대신 Editor\_FindReplace 인라인 함수를 사용해야 합니다. 이 인라인 함수를 사용하거나 [EE\_FINDA](../message/ee_finda) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
BOOL Editor_FindA( HWND hwnd, UINT nFlags, LPCSTR szFind );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nFlags`

다음 값의 조합을 지정할 수 있습니다.

| 값 | 의미 |
| --- | --- |
| FLAG\_FIND\_AROUND | 텍스트의 시작/끝으로 이동합니다. |
| FLAG\_FIND\_BOOKMARK | 문자열이 일치하는 줄에 책갈피를 설정합니다. |
| FLAG\_FIND\_CASE | 대/소문자를 구분합니다. |
| FLAG\_FIND\_COUNT | 일치하는 문자열의 개수를 셉니다. |
| FLAG\_FIND\_EMBEDDED\_NL | CSV 문서에 포함된 개행 문자와 일치하고 다른 개행 문자와는 일치하지 않습니다. |
| FLAG\_FIND\_ESCAPE | 이스케이프 시퀀스를 사용합니다. |
| FLAG\_FIND\_EXTRACT | 일치하는 줄을 새 문서로 추출합니다. |
| FLAG\_FIND\_FILTER | 필터 도구 모음을 표시하고 지정한 문자열과 일치하는 줄만 표시합니다. 이 플래그를 지정하면 FLAG\_FIND\_AROUND, FLAG\_FIND\_BOOKMARK, FLAG\_FIND\_COUNT, FLAG\_FIND\_EXTRACT, FLAG\_FIND\_NEXT, FLAG\_FIND\_OPEN\_DOC, FLAG\_FIND\_NO\_PROMPT, FLAG\_FIND\_SEL\_ONLY, FLAG\_FIND\_SAVE\_HISTORY, FLAG\_FIND\_SELECT\_ALL 플래그는 함께 지정할 수 없습니다. |
| FLAG\_FIND\_NEGATIVE | 필터 도구 모음을 표시하고 지정한 문자열과 일치하는 줄을 제외합니다. 이 플래그는 FLAG\_FIND\_FILTER 플래그와 함께 지정해야 합니다. |
| FLAG\_FIND\_NEXT | 커서 위치에서 아래쪽으로 문자열을 검색합니다. 이 플래그를 설정하지 않으면 위쪽으로 검색합니다. |
| FLAG\_FIND\_NO\_PROMPT | 문자열을 찾지 못한 경우에도 대화 상자를 표시하지 않습니다. |
| FLAG\_FIND\_ONLY\_WORD | 단어 단위로만 검색합니다. |
| FLAG\_FIND\_OPEN\_DOC | 같은 프레임 창에서 열려 있는 모든 문서를 검색합니다. |
| FLAG\_FIND\_REG\_EXP | 정규식을 사용합니다. |
| FLAG\_FIND\_SAVE\_HISTORY | 반복 검색을 위해 검색한 문자열을 저장합니다. |
| FLAG\_FIND\_SELECT\_ALL | 일치하는 문자열을 모두 선택합니다. |
| FLAG\_FIND\_SEL\_ONLY | 선택 영역에서만 검색합니다. |

`szFind`

검색할 문자열을 지정합니다.

## 반환 값

검색한 문자열을 찾으면 1을, 찾지 못하면 0을 반환합니다. 단, FLAG\_FIND\_COUNT 플래그를 지정하면 반환 값은 문서에서 일치하는 문자열의 개수입니다. 그러나 커서 위치에서 지정한 방향으로 검색한 문자열을 찾지 못하면, 문서의 나머지 부분에서 일치하는 문자열이 발견되더라도 반환 값은 0입니다. FLAG\_FIND\_FILTER 플래그를 지정하면 반환 값은 지정한 문자열과 일치하는 줄의 수입니다. 지정한 문자열이 빈 문자열이고 FLAG\_FIND\_FILTER 플래그를 지정한 경우 반환 값은 -1입니다.
