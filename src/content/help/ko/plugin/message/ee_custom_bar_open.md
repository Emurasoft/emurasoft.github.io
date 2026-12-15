# EE\_CUSTOM\_BAR\_OPEN

사용자 지정 바를 엽니다. 이 메시지를 보내기 전에 사용자 지정 바가 이미 열려 있으면 EmEditor는 그 사용자 지정 바를 닫고 새 사용자 지정 바를 엽니다. 이 메시지를 명시적으로 보내거나 [Editor\_CustomBarOpen](../macro/editor_custombaropen) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_CUSTOM_BAR_OPEN
wParam = 0;
lParam = (LPARAM) (CUSTOM_BAR_INFO*) pCustomBarInfo;
```

## 매개 변수

`pCustomBarInfo`

[CUSTOM\_BAR\_INFO 구조체](../structure/custom_bar_info)에 대한 포인터입니다.

## 반환 값

반환 값은 사용자 지정 바 ID이며, EE\_CUSTOM\_BAR\_CLOSE 메시지로 사용자 지정 바를 닫을 때 필요합니다. 메시지가 실패하면 반환 값은 0입니다.

## 버전

EmEditor Professional 버전 6.00 이상에서 지원됩니다.
