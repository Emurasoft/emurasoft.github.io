# TIP\_INFO

[EE\_SHOW\_TIP](../message/ee_show_tip) 메시지에서 사용됩니다.

```cpp
typedef struct _TIP_INFO {
	UINT cbSize;
	LPCWSTR pszTip;
	POINT_PTR ptCaret;
	POINT ptDev;
	UINT nFlags;
} TIP_INFO;
```

## 멤버

`cbSize`

이 데이터 구조체의 크기(바이트 단위)입니다. [EE\_SHOW\_TIP](../message/ee_show_tip) 메시지를 보내기 전에 이 멤버를 sizeof( TIP\_INFO )로 설정하십시오.

`pszTip`

도구 설명에 표시할 텍스트를 지정합니다. 텍스트의 길이는 3,999자를 넘을 수 없습니다. 문자열에는 "\<a href="url"\>clickable text\</a\>" 형식으로 지정한 클릭 가능한 텍스트를 포함할 수 있습니다.

`ptCaret`

현재 사용되지 않습니다.

`ptDev`

현재 사용되지 않습니다.

`nFlags`

다음 값 중 하나를 지정합니다.

|     |     |
| --- | --- |
| SHOW\_TIP\_ACTIVE\_STRING | 마우스 포인터가 놓인 활성 문자열에 도구 설명을 표시합니다. |
| SHOW\_TIP\_CURRENT\_CARET | 캐럿 위치에 도구 설명을 표시합니다. |
| SHOW\_TIP\_CURRENT\_MOUSE | 마우스 포인터 위치에 도구 설명을 표시합니다. |
| SHOW\_TIP\_HIDE | 이미 표시된 도구 설명을 숨깁니다. |

## 버전

버전 16.9 이상에서 지원됩니다.
