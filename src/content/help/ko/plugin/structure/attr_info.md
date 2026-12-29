# ATTR\_INFO

[EE\_GET\_ATTR](../message/ee_get_attr) 메시지에서 사용됩니다.

```cpp
typedef struct _ATTR_INFO {
	size_t cbSize; // in
	POINT_PTR ptLogical; // in
	UINT nFlags; // in
	UINT nAttr; // out
	WCHAR szConfigScope[MAX_CONFIG_NAME]; // out
	WCHAR szConfigDoc[MAX_CONFIG_NAME]; // out
} ATTR_INFO;
```

## 멤버

`cbSize`

\[In\] 이 데이터 구조체의 크기(바이트 단위)입니다. [EE\_GET\_ATTR](../message/ee_get_attr) 메시지를 보내기 전에 이 멤버를 sizeof( ATTR\_INFO )로 설정하십시오.

`ptLogical`

\[In\] 정보를 가져올 위치를 논리 좌표로 지정합니다.

`nFlags`

\[In\] 다음 값의 조합을 지정합니다.

| 값 | 의미 |
| --- | --- |
| AI\_NEED\_CONFIG\_SCOPE | 활성 문서의 지정한 위치에 있는 구성(범위)의 이름이 필요합니다. |
| AI\_NEED\_CONFIG\_DOC | 활성 문서에 선택된 구성의 이름이 필요합니다. |
| AI\_NEED\_ATTR\_SUB | 지정한 위치의 특성(nAttr)이 필요합니다. |
| AI\_NEED\_ALL | 위의 모든 정보가 필요합니다. |

`nAttr`

\[Out\] 이 멤버에는 다음 값 중 하나가 들어 있습니다.

| 값 | 의미 |
| --- | --- |
| ATTR\_NONE | 일반 텍스트. |
| ATTR\_COMMENT | 주석. |
| ATTR\_DOUBLE\_QUOTE | 큰따옴표 안. |
| ATTR\_SINGLE\_QUOTE | 작은따옴표 안. |
| ATTR\_TAG | 태그 안. |

`szConfigScope`

\[In, Out\] nFlags에 AI\_NEED\_CONFIG\_SCOPE가 포함되어 있으면 이 멤버에는 활성 문서의 지정한 위치에 있는 구성(범위)의 이름이 들어 있습니다. 호출할 때마다 먼저 이 멤버를 빈 문자열로 설정하십시오. 그렇지 않으면 이전 텍스트가 남아 있을 수 있습니다.

`szConfigDoc`

\[Out\] nFlags에 AI\_NEED\_CONFIG\_DOC가 포함되어 있으면 이 멤버에는 활성 문서에 선택된 구성의 이름이 들어 있습니다.

## 버전

버전 9.00 이상에서 지원됩니다.
