# SEL\_INFO

[Editor\_GetMultiSel](../macro/editor_getmultisel) 인라인 함수( [EE\_GET\_MULTI\_SEL](../message/ee_get_multi_sel) 메시지)와 [Editor\_SetMultiSel](../macro/editor_setmultisel) 인라인 함수( [EE\_SET\_MULTI\_SEL](../message/ee_set_multi_sel) 메시지)에서 사용됩니다.

```cpp
typedef struct _SEL_INFO {
	size_t cbSize;
	POINT_PTR ptStart;
	POINT_PTR ptEnd;
	POINT_PTR ptCaret;
} SEL_INFO;
```

## 필드

`cbSize`

sizeof( SEL\_INFO )를 지정해야 합니다.

`ptStart`

선택 영역의 시작 위치를 지정합니다.

`ptEnd`

선택 영역의 끝 위치를 지정합니다.

`ptCaret`

선택 영역의 커서 위치를 지정합니다. 선택 영역을 설정할 때 이 값은 `ptStart`부터 `ptEnd`까지의 위치여야 합니다.

위치는 논리 좌표(POS\_LOGICAL\_W)이며 0부터 시작합니다.

## 버전

버전 13 이상에서 지원됩니다. `cbSize` 및 `ptCaret` 필드는 버전 20.2에서 추가되었습니다.
