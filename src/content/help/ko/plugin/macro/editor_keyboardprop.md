# Editor\_KeyboardProp

지정한 명령 ID와 구성의 키보드 속성을 표시합니다. 이 인라인 함수를 사용하거나 [EE\_KEYBOARD\_PROP](../message/ee_keyboard_prop) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
BOOL Editor_KeyboardProp( HWND hwnd, UINT nCmdID, LPCWSTR pszConfigName );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nCmdID`

키보드 속성에서 처음 선택될 명령 ID를 지정합니다.

`pszConfigName`

EmEditor가 키보드 속성을 표시할 구성을 지정합니다.

## 반환 값

사용자가 키보드 속성에서 확인을 선택하면 반환 값은 TRUE입니다. 사용자가 취소를 선택하면 반환 값은 FALSE입니다.

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
