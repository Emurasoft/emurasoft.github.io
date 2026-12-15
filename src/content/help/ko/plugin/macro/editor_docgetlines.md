# Editor\_DocGetLines

지정한 문서의 줄 수를 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_LINES](../message/ee_get_lines) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
UINT_PTR Editor_DocGetLines( HWND hwnd, int iDoc, int nLogical );
UINT_PTR Editor_DocGetLines( HWND hwnd, HEEDOC hDoc, int nLogical );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`iDoc`

대상 문서의 인덱스를 지정합니다. -1을 지정하면 현재 활성 문서가 대상이 됩니다.

`hDoc`

대상 문서의 핸들을 지정합니다. NULL을 지정하면 현재 활성 문서가 대상이 됩니다.

`nLogical`

다음 값 중 하나를 지정합니다.

| 값 | 의미 |
| --- | --- |
| POS\_VIEW | 표시 좌표 |
| POS\_LOGICAL\_A | 논리 좌표(더블바이트 문자를 2로 계산) |
| POS\_LOGICAL\_W | 논리 좌표(더블바이트 문자를 1로 계산) |

## 반환 값

EmEditor의 줄 수를 반환합니다. 마지막 줄이 줄 바꿈으로 끝나면 그 다음 줄도 셉니다. 텍스트가 비어 있으면 1을 반환합니다.
