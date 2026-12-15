# EP\_SET\_PROPERTIES

플러그 인에 속성을 표시하도록 요청합니다.

```
EP_SET_PROPERTIES
hwnd = hwndParent;
wParam = 0;
lParam = 0;
```

## 매개 변수

`hwndParent`

플러그 인 설정 대화 상자의 창 핸들이거나, 메뉴에서 속성을 연 경우에는 EmEditor 보기의 창 핸들입니다.

## 반환 값

속성을 표시했으면 TRUE를, 표시하지 않았으면 FALSE를 반환해야 합니다.
