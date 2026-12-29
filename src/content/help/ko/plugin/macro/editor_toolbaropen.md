# Editor\_ToolbarOpen

사용자 지정 도구 모음을 엽니다. 이 인라인 함수를 사용하거나 [EE\_TOOLBAR\_OPEN](../message/ee_toolbar_open) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
UINT Editor_ToolbarOpen( HWND hwnd, TOOLBAR_INFO* pToolbarInfo );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pToolbarInfo`

[TOOLBAR\_INFO](../structure/toolbar_info) 구조체에 대한 포인터입니다.

## 반환 값

반환 값은 사용자 지정 도구 모음 ID입니다. 메시지가 실패하면 반환 값은 0입니다.

## 예시

예시는 [사용자 지정 도구 모음 (튜토리얼)](../tutorial/toolbar)을 참조하십시오.

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
