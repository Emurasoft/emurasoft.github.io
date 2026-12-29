# OUTLINE\_ARRAY\_INFO

[Editor\_SetOutlineArray](../macro/editor_setoutlinearray) 인라인 함수( [EE\_SET\_OUTLINE\_ARRAY](../message/ee_set_outline_array) 메시지)에서 사용됩니다.

```cpp
typedef struct _OUTLINE_ARRAY_INFO {
	int nVersion;
	UINT nFlags;
	INT_PTR nStartLine;
	INT_PTR nCount;
	BYTE* pLevelData;
} OUTLINE_ARRAY_INFO;
```

## 필드

`nVersion`

예약되어 있습니다. 1이어야 합니다.

`nFlags`

예약되어 있습니다. 0이어야 합니다.

`nStartLine`

아웃라인 수준 설정을 시작할 0부터 시작하는 논리 줄을 지정합니다.

`nCount`

줄의 수를 지정합니다.

`pLevelData`

개요 수준을 지정하는 BYTE 배열을 지정합니다. 첫 번째 수준은 0이고 최대 수준은 31입니다.

## 버전

버전 13 이상에서 지원됩니다.
