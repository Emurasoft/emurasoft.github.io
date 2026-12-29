# EE\_GET\_MULTI\_SEL

선택 영역이 여러 개 있을 때 지정한 선택 영역의 정보를 가져옵니다. 이 메시지를 명시적으로 보내거나 [Editor\_GetMultiSel](../macro/editor_getmultisel) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_GET_MULTI_SEL
wParam = (WPARAM) (UINT_PTR) iSel;
lParam = (LPARAM) (SEL_INFO*) pSelInfo;
```

## 매개 변수

`iSel`

정보를 가져올 선택 영역의 0부터 시작하는 인덱스입니다. 선택 영역의 순서는 문서의 위쪽부터입니다. -1을 지정하면 선택 영역의 개수가 반환됩니다. 다중 선택이 없으면 텍스트가 선택되어 있어도 개수는 0입니다. 이 경우에는 [Editor\_GetSelStart](../macro/editor_getselstart)와 [Editor\_GetSelEnd](../macro/editor_getselend)를 사용하십시오.

`pSelInfo`

[SEL\_INFO](../../plugin/structure/sel_info) 구조체에 대한 포인터입니다.

## 반환 값

`iSel`이 -1이면 반환 값은 선택 영역의 개수입니다. 그렇지 않으면 지정한 선택 영역의 정보를 가져온 경우 TRUE입니다. 선택 영역이 다중 선택 모드가 아니거나 함수에서 오류가 발생하면 반환 값은 FALSE입니다.

## 버전

버전 13.00 이상에서 지원됩니다.
