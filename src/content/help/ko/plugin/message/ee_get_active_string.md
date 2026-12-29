# EE\_GET\_ACTIVE\_STRING

마우스 포인터 위치의 활성 문자열(URL이나 메일 주소 등)을 가져옵니다. 활성 문자열이 없거나 빠른 보기 모드이면 문자열은 비어 있습니다. 이 메시지를 명시적으로 보내거나 [Editor\_GetActiveString](../macro/editor_getactivestring) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_GET_ACTIVE_STRING
wParam = (WPARAM) 0;
lParam = (LPARAM) (ACTIVE_STRING_INFO*) pInfo;
```

## 매개 변수

`pInfo`

[ACTIVE\_STRING\_INFO](../structure/active_string_info) 구조체에 대한 포인터입니다.

## 반환 값

종료 NULL 문자를 포함하여 활성 문자열을 가져오는 데 필요한 버퍼의 크기를 문자 단위로 반환합니다.

## 버전

버전 16.9 이상에서 지원됩니다.
