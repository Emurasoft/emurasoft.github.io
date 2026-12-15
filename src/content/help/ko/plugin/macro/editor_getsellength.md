# Editor\_GetSelLength

선택한 텍스트의 길이를 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_SEL\_LENGTH](../message/ee_get_sel_length) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
UINT_PTR Editor_GetSelLength( HWND hwnd, size_t nMaxLen = 0 );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nMaxLen`

최대 길이를 지정합니다. 길이가 이 값을 넘으면 이 값이 반환됩니다.

## 반환 값

반환 값은 선택한 텍스트의 길이입니다.

## 버전

EmEditor Professional 버전 26.1 이상에서 지원됩니다.
