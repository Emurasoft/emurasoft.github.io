# EP\_QUERY\_PROPERTIES

속성을 사용할 수 있는지 여부를 조회합니다.

```
EP_QUERY_PROPERTIES
hwnd = hwndParent;
wParam = 0;
lParam = 0;
```

## 매개 변수

`hwndParent`

플러그 인 설정 대화 상자의 창 핸들이거나, 메뉴에서 속성을 연 경우에는 EmEditor 보기의 창 핸들입니다.

## 반환 값

속성을 사용할 수 있으면 TRUE를, 사용할 수 없으면 FALSE를 반환해야 합니다.

[프레임워크](../framework/index)를 사용하는 경우에는 이 메시지가 오면 클래스의 `QueryProperties` 함수가 호출됩니다. 예시는 [속성 대화 상자 (튜토리얼)](../tutorial/dialog)을 참조하십시오.
