# EP\_QUERY\_UNINSTALL

플러그 인을 제거할 수 있는지 여부를 조회합니다.

```
EP_QUERY_UNINSTALL
hwnd = hwndParent;
wParam = 0;
lParam = 0;
```

## 매개 변수

`hwndParent`

플러그 인 설정 대화 상자의 창 핸들입니다.

## 반환 값

플러그 인을 제거할 수 있으면 반환 값은 TRUE입니다. 플러그 인을 제거할 수 없으면 반환 값은 FALSE입니다.
