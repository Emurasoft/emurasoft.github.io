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

[프레임워크](../framework/index)를 사용하는 경우에는 이 메시지가 오면 클래스의 `QueryUninstall` 함수가 호출됩니다. 예시는 [EP\_SET\_UNINSTALL](ep_set_uninstall)을 참조하십시오.
