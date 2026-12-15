# Editor\_IsCharHalfOrFull

(1) UTF-16 문자 값 또는 (2) 스칼라 값으로 표현된 지정한 문자가 반각 문자인지 전각 문자인지 확인합니다. (3) 지정한 문자열의 너비 합계를 셀 수도 있습니다. 이 인라인 함수를 사용하거나 [EE\_IS\_CHAR\_HALF\_OR\_FULL](../message/ee_is_char_half_or_full) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
(1) int Editor_IsCharHalfOrFull( HWND hwnd, WCHAR ch );
(2) int Editor_IsCharHalfOrFull( HWND hwnd, UINT nScaler );
(3) INT_PTR Editor_IsCharHalfOrFull( HWND hwnd, LPCWSTR pStr, INT_PTR cchStr );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`ch`

(1) 조회할 유니코드 문자를 UTF-16 문자 값으로 표현한 것입니다.

`nScaler`

(2) 조회할 유니코드 문자를 스칼라 값으로 표현한 것입니다.

`pStr`

(3) 조회할 UTF-16 문자열입니다.

`cchStr`

(3) 조회할 문자열의 길이(UTF-16 문자 단위)입니다.

## 반환 값

(1) `ch`가 반각 문자이면 1을 반환하고, `ch`가 전각 문자 또는 상위나 하위 서로게이트 문자이면 2를 반환합니다. 지정한 문자가 문자 위치를 진행시키지 않으면 0을 반환할 수 있습니다.

(2) `nScaler`가 반각 문자이면 1을 반환하고, `nScaler`가 전각 문자이면 2를 반환합니다. 지정한 문자가 문자 위치를 진행시키지 않으면 0을 반환할 수 있습니다.

(3) 지정한 문자열과 길이의 너비 합계를 반환합니다.
