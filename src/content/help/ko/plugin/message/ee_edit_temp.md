# EE\_EDIT\_TEMP

임시 텍스트를 새 문서로 열거나, 기존 임시 텍스트를 활성화, 저장 또는 닫습니다. 이 메시지를 명시적으로 보내거나 [Editor\_ActivateTemp](../macro/editor_activatetemp), [Editor\_CloseTemp](../macro/editor_closetemp), [Editor\_EditTemp](../macro/editor_edittemp) 또는 [Editor\_SaveTemp](../macro/editor_savetemp) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_EDIT_TEMP
wParam = 0;
lParam = (LPARAM) (TEMP_INFO*) pTI;
```

## 매개 변수

`pTI`

[TEMP\_INFO](../structure/temp_info) 구조체에 대한 포인터입니다.

## 반환 값

반환 값은 새 문서의 ID이며, 실패하거나 TEMP\_INFO\_NO\_ID를 지정하면 0입니다. 단, 임시 텍스트를 닫을 때는 사용되지 않습니다.

## 버전

EmEditor 버전 9.00 이상에서 지원됩니다.
