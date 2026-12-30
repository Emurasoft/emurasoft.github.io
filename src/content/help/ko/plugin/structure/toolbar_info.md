# TOOLBAR\_INFO

[Editor\_ToolbarOpen 인라인 함수](../macro/editor_toolbaropen)( [EE\_TOOLBAR\_OPEN 메시지](../message/ee_toolbar_open)) 및 사용자 지정 도구 모음과 관련된 이벤트에서 사용됩니다.

```cpp
typedef struct _TOOLBAR_INFO {
	size_t cbSize;
	HWND hwndRebar;
	HWND hwndClient;
	LPCWSTR pszTitle;
	UINT nMask;
	UINT nID;
	UINT nFlags;
	UINT fStyle;
	UINT cxMinChild;
	UINT cyMinChild;
	UINT cx;
	UINT cxIdeal;
	UINT nBand;
	WORD wPlugInCmdID;
} TOOLBAR_INFO;
```

## 멤버

`cbSize`

이 데이터 구조체의 크기(바이트 단위)입니다. [EE\_TOOLBAR\_OPEN](../message/ee_toolbar_open) 메시지를 보내기 전에 이 멤버를 sizeof( TOOLBAR\_INFO )로 설정하십시오.

`hwndRebar`

EE\_TOOLBAR\_OPEN 메시지 처리기 안에서 도구 모음이 만들어지면 EmEditor는 리바 창의 핸들을 저장합니다.

`hwndClient`

클라이언트 도구 모음 창의 핸들을 지정합니다.

`pszTitle`

도구 모음의 제목 문자열을 지정합니다.

`nMask`

다음 값의 조합을 지정합니다.

| 값 | 의미 |
| --- | --- |
| TIM\_REBAR | hwndRebar 매개 변수가 유효합니다. |
| TIM\_CLIENT | hwndClient 매개 변수가 유효합니다. |
| TIM\_TITLE | pszTitle 매개 변수가 유효합니다. |
| TIM\_ID | nID 매개 변수가 유효합니다. |
| TIM\_FLAGS | nFlags 매개 변수가 유효합니다. |
| TIM\_STYLE | fStyle 매개 변수가 유효합니다. |
| TIM\_MINCHILD | cxMinChild 및 cyMinChild 매개 변수가 유효합니다. |
| TIM\_CX | cx 매개 변수가 유효합니다. |
| TIM\_CXIDEAL | cxIdeal 매개 변수가 유효합니다. |
| TIM\_BAND | nBand 매개 변수가 유효합니다. |
| TIM\_PLUG\_IN\_CMD\_ID | wPlugInCmdID 매개 변수가 유효합니다. |

`nID`

도구 모음을 열면 EmEditor가 이 필드를 새 도구 모음의 ID로 설정합니다. 이벤트에서 이 필드는 도구 모음의 ID입니다.

`nFlags`

[EE\_TOOLBAR\_OPEN](../message/ee_toolbar_open) 메시지에서는 사용되지 않습니다. EVENT\_TOOLBAR\_CLOSED 이벤트에서는 이 필드에 도구 모음이 닫힌 이유가 들어 있습니다.

| 값 | 의미 |
| --- | --- |
| 0 | 사용자가 도구 모음을 닫았습니다. |
| CLOSED\_FRAME\_WINDOW | 프레임 창이 닫히고 있습니다. |

`fStyle`

밴드 스타일을 지정하는 플래그입니다. 도구 모음을 숨기려면 RBBS\_HIDDEN을 포함하십시오. 이 매개 변수는 REBARBANDINFO 구조체의 fStyle 매개 변수와 같습니다.

`cxMinChild`

자식 창의 최소 너비(픽셀 단위)입니다. 이 매개 변수는 REBARBANDINFO 구조체의 cxMinChild 매개 변수와 같습니다.

`cyMinChild`

자식 창의 최소 높이(픽셀 단위)입니다. 이 매개 변수는 REBARBANDINFO 구조체의 cyMinChild 매개 변수와 같습니다.

`cx`

밴드의 길이(픽셀 단위)입니다. 이 매개 변수는 REBARBANDINFO 구조체의 cx 매개 변수와 같습니다.

`cxIdeal`

밴드의 이상적인 너비(픽셀 단위)입니다. 이 매개 변수는 REBARBANDINFO 구조체의 cxIdeal 매개 변수와 같습니다.

`nBand`

밴드가 삽입될 위치의 0부터 시작하는 인덱스입니다. 이 매개 변수를 -1로 설정하면 리바 컨트롤은 새 밴드를 마지막 위치에 추가합니다. 버전 26.5.3 이하에서는 밴드 수 이상의 인덱스를 지정하면 마지막 밴드 앞에 삽입됩니다.

`wPlugInCmdID`

플러그 인의 명령 ID입니다.

## 버전

버전 7.00 이상에서 지원됩니다.
