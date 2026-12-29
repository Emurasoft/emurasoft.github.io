# EE\_GET\_LINES

지정한 문서의 줄 수를 가져옵니다. 이 메시지를 명시적으로 보내거나 [Editor\_DocGetLines](../macro/editor_docgetlines) 인라인 함수 또는 [Editor\_GetLines](../macro/editor_getlines) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_GET_LINES
wParam = (WPARAM) MAKEWPARAM(nLogical, iDoc+1);
lParam = hDoc;
```

## 매개 변수

`nLogical`

다음 값 중 하나를 지정합니다.

| 값 | 의미 |
| --- | --- |
| POS\_VIEW | 표시 좌표 |
| POS\_LOGICAL\_A | 논리 좌표(더블바이트 문자를 2로 계산) |
| POS\_LOGICAL\_W | 논리 좌표(더블바이트 문자를 1로 계산) |

`iDoc`

대상 문서가 있는 탭의 인덱스를 지정합니다. 탭의 분할 창에 두 문서가 있으면 활성 문서가 대상이 됩니다. wParam의 상위 워드에 1부터 시작하는 인덱스를 지정해야 합니다. wParam의 상위 워드에 0을 지정하면 현재 활성 문서가 대상이 됩니다.

`hDoc`

필요에 따라 대상 문서의 핸들을 지정합니다. 이 매개 변수를 지정하는 경우 iDoc은 0이어야 합니다.

## 반환 값

EmEditor의 줄 수를 반환합니다. 마지막 줄이 줄 바꿈으로 끝나면 그 다음 줄도 셉니다. 텍스트가 비어 있으면 1을 반환합니다.
