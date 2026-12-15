# Editor\_GetColor

지정한 부분의 텍스트 색, 배경색 및 스타일을 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_COLOR](../message/ee_get_color) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
BOOL Editor_GetColor( HWND hwnd, BOOL bFind, UINT nIndex, COLORREF* pclrText, COLORREF* pclrBack, int* pnAttr );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`bFind`

찾기의 색을 가져오려면 TRUE를, 다른 부분의 색을 가져오려면 FALSE를 지정합니다.

`nIndex`

색을 가져올 인덱스를 지정합니다. bFind가 FALSE이면 인덱스는 MAX\_SMART\_COLOR보다 작아야 합니다.

`pclrText`

텍스트 색을 받을 포인터를 지정합니다. 색의 RGB 값이거나 다음 값 중 하나입니다.

| 값 | 의미 |
| --- | --- |
| DEFAULT\_COLOR | Windows 시스템 색이 사용됩니다. |
| TRANSPARENT\_COLOR | 색이 투명합니다. |

`pclrBack`

배경색을 받을 포인터를 지정합니다. 색의 RGB 값이거나 다음 값 중 하나입니다.

| 값 | 의미 |
| --- | --- |
| DEFAULT\_COLOR | Windows 시스템 색이 사용됩니다. |
| TRANSPARENT\_COLOR | 색이 투명합니다. |

`pnAttr`

스타일을 받을 포인터를 지정합니다. 다음 값 중 하나입니다.

| 값 | 의미 |
| --- | --- |
| SMART\_COLOR\_FONT\_NORMAL | 글꼴이 보통입니다. |
| SMART\_COLOR\_FONT\_UNDERLINE | 글꼴에 밑줄이 있습니다. |
| SMART\_COLOR\_FONT\_BOLD | 글꼴이 굵게입니다. |
| SMART\_COLOR\_FONT\_ITALIC | 글꼴이 기울임꼴입니다. |
| SMART\_COLOR\_FONT\_WIGGLY | 글꼴에 물결선이 있습니다. |
| SMART\_COLOR\_FONT\_DOTTED | 선의 경우 지정한 선이 점선이 됩니다. |
| SMART\_COLOR\_FONT\_THICK\_LINE | 선의 경우 지정한 선이 굵은 선이 됩니다. |

## 반환 값

성공하면 반환 값은 TRUE이고, 실패하면 FALSE입니다.

## 버전

버전 14.4 이상에서 지원됩니다.
