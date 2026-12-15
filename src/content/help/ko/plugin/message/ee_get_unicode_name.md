# EE\_GET\_UNICODE\_NAME

지정한 문자 또는 문자열의 유니코드 이름을 가져옵니다. 이 메시지를 명시적으로 보내거나 [Editor\_GetUnicodeName 인라인 함수](../macro/editor_getunicodename)를 사용할 수 있습니다.

```cpp
EE_GET_UNICODE_NAME
wParam = (WPARAM)(UNICODE_NAME_INFO*)pUNI;
lParam = 0;
```

## 매개 변수

`pUNI`

[UNICODE\_NAME\_INFO 구조체](../structure/unicode_name_info)에 대한 포인터를 지정합니다.

## 반환 값

UNICODE\_NAME\_INFO 구조체의 `cchBuf` 필드가 0이면 반환 값은 텍스트를 받을 수 있는 버퍼에 필요한 크기(문자 단위)입니다. 그렇지 않으면 반환 값은 버퍼에 복사된 문자 수이며, 종료 null 문자는 포함하지 않습니다.

`cbSize` 필드가 `sizeof(UNICODE_NAME_INFO)`가 아니거나 `pstrSrc` 필드가 NULL이면 반환 값은 0입니다.

## 버전

버전 19.1 이상에서 지원됩니다.
