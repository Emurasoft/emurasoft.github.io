# EE\_KEYBOARD\_PROP

지정한 명령 ID와 구성의 키보드 속성을 표시합니다. 이 메시지를 명시적으로 보내거나 [Editor\_KeyboardProp](../macro/editor_keyboardprop) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_KEYBOARD_PROP
wParam = (WPARAM)(UINT)nCmdID;
lParam = (LPARAM)(LPCWSTR)pszConfigName;
```

## 매개 변수

`nCmdID`

키보드 속성에서 처음 선택될 명령 ID를 지정합니다.

`pszConfigName`

EmEditor가 키보드 속성을 표시할 구성을 지정합니다. NULL이면 모든 구성의 키보드 설정이 표시됩니다.

## 반환 값

사용자가 키보드 속성에서 확인을 선택하면 반환 값은 TRUE입니다. 사용자가 취소를 선택하면 반환 값은 FALSE입니다.

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
