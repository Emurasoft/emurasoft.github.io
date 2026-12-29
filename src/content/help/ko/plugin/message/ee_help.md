# EE\_HELP

도움말의 지정한 페이지를 표시합니다. 이 메시지를 명시적으로 보내거나 [Editor\_Help](../macro/editor_help) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_HELP
wParam = 0
(LPCWSTR)lParam = szPageURL
```

## 매개 변수

`szPageURL`

도움말의 최상위를 기준으로 한 도움말 페이지의 상대 경로를 지정합니다(예: `plugin/index.html`). 전체 URL은 사용할 수 없습니다. 이 매개 변수가 NULL이면 도움말의 첫 페이지가 표시됩니다.

## 반환 값

반환 값은 사용되지 않습니다.

## 버전

EmEditor 버전 7.00 이상에서 지원됩니다.
