# Editor\_GetConfigA

선택된 구성 이름을 ANSI 문자열로 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_CONFIGA](../message/ee_get_configa) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
void Editor_GetConfigA( HWND hwnd, LPSTR szConfigName );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`szConfigName`

구성 이름을 받을 버퍼를 지정합니다. 버퍼의 크기는 최소 MAX\_CONFIG\_NAME바이트여야 합니다.

## 반환 값

반환 값은 사용되지 않습니다.
