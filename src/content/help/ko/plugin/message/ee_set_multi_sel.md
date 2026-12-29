# EE\_SET\_MULTI\_SEL

선택 영역이 여러 개 있을 때 지정한 선택 영역의 정보를 설정합니다. 이 메시지를 명시적으로 보내거나 [Editor\_SetMultiSel](../macro/editor_setmultisel) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_SET_MULTI_SEL
wParam = (WPARAM) (UINT_PTR) iSel;
lParam = (LPARAM) (const SEL_INFO*) pSelInfo;
```

## 매개 변수

`iSel`

정보를 설정할 선택 영역의 0부터 시작하는 인덱스입니다. 선택 영역의 순서는 문서의 위쪽부터입니다.

`pSelInfo`

[SEL\_INFO](../../plugin/structure/sel_info) 구조체에 대한 포인터입니다.

## 반환 값

지정한 선택 정보가 설정되면 TRUE입니다. 선택이 다중 선택 모드가 아니거나 함수에서 오류가 발생하면 반환 값은 FALSE입니다. 빠른 보기 모드에서도 반환 값은 FALSE입니다. 새 선택 영역이 다른 선택 영역과 겹치면 두 선택 영역이 합쳐져 선택 영역의 개수가 줄어듭니다. 선택 영역을 다른 선택 영역 너머로 이동하면 인덱스가 바뀝니다.

## 버전

버전 20.2 이상에서 지원됩니다.
