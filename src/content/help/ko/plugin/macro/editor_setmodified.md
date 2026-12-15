# Editor\_SetModified

텍스트의 수정 상태를 변경합니다. 이 인라인 함수를 사용하거나 [EE\_SET\_MODIFIED](../message/ee_set_modified) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
void Editor_SetModified( HWND hwnd, BOOL bModified );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`bModified`

수정됨 상태로 변경하려면 TRUE를, 수정되지 않음 상태로 변경하려면 FALSE를 지정합니다.

## 반환 값

반환 값은 사용되지 않습니다.
