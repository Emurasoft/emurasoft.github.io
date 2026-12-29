# Editor\_ReplaceA

ANSI 문자열을 바꿉니다. 이 인라인 함수는 더 이상 사용되지 않습니다. 새 플러그 인에서는 대신 Editor\_FindReplace 인라인 함수를 사용해야 합니다. 이 인라인 함수를 사용하거나 [EE\_REPLACEA](../message/ee_replacea) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
int Editor_ReplaceA( HWND hwnd, UINT nFlags, LPCSTR szFindReplace );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nFlags`

다음 값의 조합을 지정할 수 있습니다.

| 값 | 의미 |
| --- | --- |
| FLAG\_FIND\_CASE | 대/소문자를 구분합니다. |
| FLAG\_FIND\_EMBEDDED\_NL | CSV 문서에 포함된 개행 문자와 일치하고 다른 개행 문자와는 일치하지 않습니다. |
| FLAG\_FIND\_ESCAPE | 이스케이프 시퀀스를 사용합니다. |
| FLAG\_FIND\_NO\_PROMPT | 문자열을 찾지 못한 경우에도 대화 상자를 표시하지 않습니다. |
| FLAG\_FIND\_ONLY\_WORD | 단어 단위로만 검색합니다. |
| FLAG\_FIND\_OPEN\_DOC | 같은 프레임 창에서 열려 있는 모든 문서를 검색합니다. |
| FLAG\_FIND\_REG\_EXP | 정규식을 사용합니다. |
| FLAG\_FIND\_SAVE\_HISTORY | 반복 검색을 위해 검색한 문자열을 저장합니다. |
| FLAG\_REPLACE\_ALL | 일치하는 항목을 모두 바꿉니다. |
| FLAG\_REPLACE\_SEL\_ONLY | FLAG\_REPLACE\_ALL과 함께 지정하면 선택 영역에서만 바꿉니다. |

`szFindReplace`

검색할 문자열과 바꿀 문자열을 지정합니다. 검색할 문자열과 바꿀 문자열을 이 순서대로 지정해야 합니다. 두 문자열 사이에는 null 문자('\\0')를 삽입해야 합니다. 문자열은 문서의 인코딩에 해당하는 ANSI 코드 페이지를 사용하여 유니코드로 변환됩니다. 인코딩이 유니코드(UTF-8 포함)이면 시스템 ANSI 코드 페이지가 사용됩니다.

## 반환 값

메시지가 성공하면 반환 값은 0이 아닌 값입니다. 메시지가 실패하면 반환 값은 0입니다. FLAG\_REPLACE\_ALL을 지정한 경우 반환 값은 바꾼 횟수이며, 문자열을 찾지 못하면 0, 오류가 발생하면 -1입니다. 빠른 보기 모드에서는 메시지가 항상 실패합니다. 대신 [EE\_FIND\_REPLACE](../message/ee_find_replace) 메시지를 사용하십시오.
