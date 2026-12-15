# Editor\_EnumConfig

사용 가능한 구성을 열거합니다. 이 인라인 함수를 사용하거나 [EE\_ENUM\_CONFIG](../message/ee_enum_config) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
size_t Editor_EnumConfig( HWND hwnd, LPWSTR pBuf, size_t cchBuf );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`cchBuf`

버퍼의 크기를 문자 단위로 지정합니다. 구성 목록의 끝에 null 문자 두 개가 추가된다는 점에 유의하십시오. 0을 지정하면 이 메시지는 구성 목록을 가져오는 데 필요한 크기를 반환합니다.

`pBuf`

구성 목록을 받을 버퍼에 대한 포인터를 지정합니다. 이 버퍼에는 각각 null 문자로 구분된 사용 가능한 구성의 목록이 저장됩니다. 구성 목록의 끝에는 null 문자 두 개가 추가됩니다. `cchBuf`가 0이면 `pBuf`는 NULL일 수 있습니다.

## 반환 값

반환 값은 구성 목록을 가져오는 데 필요한 크기입니다.

## 버전

버전 6.00 이상에서 지원됩니다.
