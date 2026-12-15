# Editor\_SetMultiSel

다중 선택을 사용할 수 있을 때 지정한 선택 영역의 정보를 설정합니다. 이 인라인 함수를 사용하거나 [EE\_SET\_MULTI\_SEL](../message/ee_set_multi_sel) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
UINT_PTR Editor_SetMultiSel( HWND hwnd, UINT_PTR iSel, const SEL_INFO* pSelInfo );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`iSel`

정보를 설정할 선택 영역의 인덱스입니다.

`pSelInfo`

[SEL\_INFO](../structure/sel_info) 구조체에 대한 포인터입니다.

## 반환 값

지정한 선택 영역 정보를 설정하면 TRUE입니다. 선택 영역이 다중 선택 모드가 아니거나 함수에서 오류가 발생하면 반환 값은 FALSE입니다.
