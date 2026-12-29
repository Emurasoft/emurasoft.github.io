# GET\_COLOR\_INFO

[EE\_GET\_COLOR](../message/ee_get_color) 메시지에서 사용됩니다.

```cpp
typedef struct _GET_COLOR_INFO {
	UINT cbSize;
	BOOL bFind;
	UINT nIndex;
	COLORREF clrText;
	COLORREF clrBack;
	int nAttr;
} GET_COLOR_INFO;
```

## 필드

`cbSize`

\[In\] 이 데이터 구조체의 크기(바이트 단위)입니다. [EE\_GET\_COLOR](../message/ee_get_color) 메시지를 보내기 전에 이 멤버를 sizeof( GET\_COLOR\_INFO )로 설정하십시오.

`bFind`

\[in\] 찾기의 색을 가져오려면 TRUE를, 다른 부분의 색을 가져오려면 FALSE를 지정합니다.

`nIndex`

\[in\] 색을 가져올 인덱스를 지정합니다. bFind가 FALSE이면 인덱스는 MAX\_SMART\_COLOR보다 작아야 합니다. bFind가 TRUE이면 인덱스 0은 찾기의 색이고, 1 이상은 강조 표시된 검색 문자열의 색입니다.

`clrText`

\[out\] [EE\_GET\_COLOR](../message/ee_get_color) 메시지에서 반환된 후 이 멤버에는 텍스트 색이 들어 있습니다. 값은 색의 RGB 값이거나 다음 값 중 하나일 수 있습니다.

| 값 | 의미 |
| --- | --- |
| DEFAULT\_COLOR | Windows 시스템 색이 사용됩니다. |
| TRANSPARENT\_COLOR | 색이 투명합니다. |

`clrBack`

\[out\] [EE\_GET\_COLOR](../message/ee_get_color) 메시지에서 반환된 후 이 멤버에는 배경색이 들어 있습니다. 값은 색의 RGB 값이거나 다음 값 중 하나일 수 있습니다.

| 값 | 의미 |
| --- | --- |
| DEFAULT\_COLOR | Windows 시스템 색이 사용됩니다. |
| TRANSPARENT\_COLOR | 색이 투명합니다. |

`nAttr`

\[out\] [EE\_GET\_COLOR](../message/ee_get_color) 메시지에서 반환된 후 이 멤버에는 스타일이 들어 있습니다. 값은 다음 값 중 하나입니다.

| 값 | 의미 |
| --- | --- |
| SMART\_COLOR\_FONT\_NORMAL | 글꼴이 보통입니다. |
| SMART\_COLOR\_FONT\_UNDERLINE | 글꼴에 밑줄이 있습니다. |
| SMART\_COLOR\_FONT\_BOLD | 글꼴이 굵게입니다. |
| SMART\_COLOR\_FONT\_ITALIC | 글꼴이 기울임꼴입니다. |
| SMART\_COLOR\_FONT\_WIGGLY | 글꼴에 물결선이 있습니다. |
| SMART\_COLOR\_FONT\_DOTTED | 선의 경우 지정한 선이 점선이 됩니다. |
| SMART\_COLOR\_FONT\_THICK\_LINE | 선의 경우 지정한 선이 굵은 선이 됩니다. |

## 버전

버전 14.4 이상에서 지원됩니다.
