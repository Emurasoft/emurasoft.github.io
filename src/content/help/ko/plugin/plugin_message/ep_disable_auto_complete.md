# EP\_DISABLE\_AUTO\_COMPLETE

괄호/따옴표 자동 완성 기능을 사용하지 않도록 할지 여부를 조회합니다. 이 기능은 구성 속성의 [**강조 표시 (2)** 페이지](../../dlg/properties/highlight2/index)에 있는 **일치하는 괄호/대괄호** **강조 표시** 체크 박스로 정의됩니다.

```
EP_DISABLE_AUTO_COMPLETE
hwnd = hwndParent;
wParam = 0;
lParam = 0;
```

## 매개 변수

`hwndParent`

플러그 인 설정 대화 상자의 창 핸들입니다.

## 반환 값

자동 완성 기능을 사용하지 않도록 해야 하면 TRUE를, 자동 완성 기능을 허용하면 FALSE를 반환해야 합니다.

## 버전

버전 9.00 이상에서 지원됩니다.
