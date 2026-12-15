# Editor\_ActivateTemp

기존 임시 텍스트를 새 문서로 엽니다. 이 인라인 함수를 사용하거나 [EE\_EDIT\_TEMP](../message/ee_edit_temp) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
UINT Editor_ActivateTemp( HWND hwnd, UINT nEditID, const POINT_PTR* pptInitialCaret = NULL );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nEditID`

활성화할 임시 텍스트의 ID를 지정합니다.

`pptInitialCaret`

초기 커서 위치를 지정합니다.

## 반환 값

반환 값은 새 문서의 ID입니다.

## 버전

EmEditor 버전 9.00 이상에서 지원됩니다.
