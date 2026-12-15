# EP\_USER\_MSG

플러그 인에 사용자 정의 메시지를 보냅니다.

```
EP_USER_MSG
hwnd = hwndView;
wParam = wParam;
lParam = lParam;
```

## 매개 변수

`hwndView`

EmEditor 보기의 창 핸들입니다.

`wParam`

첫 번째 매개 변수입니다. 이 매개 변수의 의미는 플러그 인에 따라 다릅니다.

`lParam`

두 번째 매개 변수입니다. 이 매개 변수의 의미는 플러그 인에 따라 다릅니다.

## 반환 값

반환 값의 의미는 플러그 인에 따라 다릅니다.

## 참고

이 메시지는 다른 플러그 인이 PLUGIN\_FLAG\_USER\_MSG를 지정하여 [Editor\_ExecPlugin](../macro/editor_execplugin) 인라인 함수를 사용하거나, 매크로가 eePluginUserMessage를 지정하여 [`ExecutePlugin`](../../macro/editor/editor_executeplugin) 메서드를 사용할 때 보내집니다.

## 버전

버전 15.5 이상에서 지원됩니다.
