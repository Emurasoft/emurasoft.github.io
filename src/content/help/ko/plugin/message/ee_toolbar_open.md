# EE\_TOOLBAR\_OPEN

사용자 지정 도구 모음을 엽니다. 이 메시지를 명시적으로 보내거나 [Editor\_ToolbarOpen](../macro/editor_toolbaropen) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_TOOLBAR_OPEN
wParam = 0;
lParam = (LPARAM) (TOOLBAR_INFO*) pToolbarInfo;
```

## 매개 변수

`pToolbarInfo`

[TOOLBAR\_INFO 구조체](../structure/toolbar_info)에 대한 포인터입니다.

## 반환 값

반환 값은 사용자 지정 도구 모음 ID입니다. 메시지가 실패하면 반환 값은 0입니다.

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
