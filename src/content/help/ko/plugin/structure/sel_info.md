# SEL\_INFO

Editor\_GetMultiSel 인라인 함수
( [EE\_GET\_MULTI\_SEL](../../plugin/message/ee_get_multi_sel) 메시지)에 의해 사용됩니다.

```cpp
typedef struct _SEL_INFO {
	POINT_PTR ptStart;
	POINT_PTR ptEnd;
} SET_INFO;
```

## 필드

`ptStart`

선택 영역의 시작 지점을 지정합니다.

`ptEnd`

선택 영역의 끝 지점을 지정합니다.

## 버전

EmEditor 버전 13 이상에서만 지원됩니다.
