# Editor\_GetMultiSel

다중 선택을 사용할 수 있을 때 지정한 선택 영역의 정보를 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_MULTI\_SEL](../message/ee_get_multi_sel) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
UINT_PTR Editor_GetMultiSel( HWND hwnd, UINT_PTR iSel, SEL_INFO* pSelInfo );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`iSel`

정보를 가져올 선택 영역의 인덱스입니다. -1을 지정하면 선택 영역의 개수가 반환됩니다.

`pSelInfo`

[SEL\_INFO](../structure/sel_info) 구조체에 대한 포인터입니다.

## 반환 값

`iSel`이 -1이면 반환 값은 선택 영역의 개수입니다. 그렇지 않으면 지정한 선택 영역의 정보를 가져온 경우 TRUE입니다. 선택 영역이 다중 선택 모드가 아니거나 함수에서 오류가 발생하면 반환 값은 FALSE입니다.
