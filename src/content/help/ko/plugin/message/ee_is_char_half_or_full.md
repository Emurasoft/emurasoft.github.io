# EE\_IS\_CHAR\_HALF\_OR\_FULL

(1) UTF-16 문자 값 또는 (2) 스칼라 값으로 표현된 지정한 문자가 반각 문자인지 전각 문자인지 확인합니다. (3) 지정한 문자열의 너비 합계를 셀 수도 있습니다. 이 메시지를 명시적으로 보내거나 [Editor\_IsCharHalfOrFull](../macro/editor_ischarhalforfull) 인라인 함수를 사용할 수 있습니다.

```cpp
(1) EE_IS_CHAR_HALF_OR_FULL
(WCHAR)wParam = ch
(int)lParam = 0
```

```cpp
(2) EE_IS_CHAR_HALF_OR_FULL
(UINT)wParam = nScaler
(int)lParam = -1
```

```cpp
(3) EE_IS_CHAR_HALF_OR_FULL
(INT_PTR)wParam = cchStr
(LPCWSTR)lParam = pStr
```

## 매개 변수

`ch`

조회할 유니코드 문자입니다.

`ch`

(1) 조회할 유니코드 문자를 UTF-16 문자 값으로 표현한 것입니다.

`nScaler`

(2) 조회할 유니코드 문자를 스칼라 값으로 표현한 것입니다.

`pStr`

(3) 조회할 UTF-16 문자열입니다.

`cchStr`

(3) 조회할 문자열의 길이(문자 단위)입니다.

## 반환 값

(1) `ch`가 반각 문자이면 1을 반환하고, `ch`가 전각 문자 또는 상위나 하위 서로게이트 문자이면 2를 반환합니다. 지정한 문자가 문자 위치를 진행시키지 않으면 0을 반환할 수 있습니다.

(2) `nScaler`가 반각 문자이면 1을 반환하고, `nScaler`가 전각 문자이면 2를 반환합니다. 지정한 문자가 문자 위치를 진행시키지 않으면 0을 반환할 수 있습니다.

(3) 지정한 문자열과 길이의 너비 합계를 반환합니다.
