# CUSTOM\_BAR\_INFO

[Editor\_CustomBarOpen](../macro/editor_custombaropen) 인라인 함수( [EE\_CUSTOM\_BAR\_OPEN](../message/ee_custom_bar_open) 메시지)에서 사용됩니다.

```cpp
typedef struct _CUSTOM_BAR_INFO {
	size_t cbSize;
	HWND hwndCustomBar;
	HWND hwndClient;
	LPCWSTR pszTitle;
	int iPos;
} CUSTOM_BAR_INFO;
```

## 멤버

`cbSize`

\[in\] 이 데이터 구조체의 크기(바이트 단위)입니다. EE\_CUSTOM\_BAR\_OPEN 메시지를 보내기 전에 이 멤버를 sizeof( CUSTOM\_BAR\_INFO )로 설정하십시오.

`hwndCustomBar`

\[out\] EE\_CUSTOM\_BAR\_OPEN 메시지가 성공하면 사용자 지정 모음 창의 핸들이 저장됩니다. 같은 클라이언트 창의 사용자 지정 모음이 이미 열려 있으면 저장되지 않습니다.

`hwndClient`

\[in\] 클라이언트 창의 핸들입니다.

`pszTitle`

\[in\] 사용자 지정 모음 제목에 사용할 문자열입니다.

`iPos`

\[in\] 사용자 지정 모음의 초기 위치입니다.

| 값 | 의미 |
| --- | --- |
| CUSTOM\_BAR\_LEFT (0) | 창의 왼쪽. |
| CUSTOM\_BAR\_TOP (1) | 창의 위쪽. |
| CUSTOM\_BAR\_RIGHT (2) | 창의 오른쪽. |
| CUSTOM\_BAR\_BOTTOM (3) | 창의 아래쪽. |

## 버전

EmEditor Professional 버전 6.00 이상에서 지원됩니다.
