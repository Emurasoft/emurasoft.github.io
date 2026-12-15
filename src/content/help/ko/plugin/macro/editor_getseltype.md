# Editor\_GetSelType

선택 상태의 유형을 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_SEL\_TYPE](../message/ee_get_sel_type) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
int Editor_GetSelType( HWND hwnd );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

## 반환 값

다음 값의 조합을 반환합니다. SEL\_TYPE\_NONE, SEL\_TYPE\_CHAR, SEL\_TYPE\_LINE, SEL\_TYPE\_BOX는 서로 조합되지 않습니다. SEL\_TYPE\_KEYBOARD, SEL\_TYPE\_KEEP, SEL\_TYPE\_MULTI는 다른 값과 조합될 수 있습니다. 이 값을 제외한 유형을 가져오려면 `(nSelType & SEL_TYPE_MASK)`를 사용합니다.

| 값 | 의미 |
| --- | --- |
| SEL\_TYPE\_NONE | 아무것도 선택되지 않았습니다. |
| SEL\_TYPE\_CHAR | 문자가 선택되었습니다. |
| SEL\_TYPE\_LINE | 줄이 선택되었습니다. |
| SEL\_TYPE\_BOX | 상자가 선택되었습니다. |
| SEL\_TYPE\_KEYBOARD | 키보드로 선택되었습니다. |
| SEL\_TYPE\_KEEP | 커서가 이동하는 동안 선택 영역이 유지됩니다. |
| SEL\_TYPE\_MULTI | 다중 선택을 사용할 수 있습니다. |

## 버전

EmEditor Professional 버전 3.00 이상에서 지원됩니다.
