# EE\_GET\_SEL\_LENGTH

선택한 텍스트의 길이를 가져옵니다. 이 메시지를 명시적으로 보내거나 [Editor_GetSelLength](../macro/editor_getsellength) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_GET_SEL_LENGTH
wParam = (WPARAM) (size_t) nMaxLen;
lParam = (LPARAM) 0;
```

## 매개 변수

`nMaxLen`

최대 길이를 지정합니다. 길이가 이 값을 넘으면 이 값이 반환됩니다. 이 매개 변수가 0이면 길이는 제한되지 않습니다. 다중 선택이 있으면 반환 값이 이 값보다 클 수 있습니다. 빠른 보기 모드에서 67,108,864개를 넘는 문자가 선택되어 있으면 이 값이 반환되므로, 이 매개 변수가 0이면 반환 값은 0입니다.

## 반환 값

반환 값은 선택한 텍스트의 길이입니다.

## 버전

EmEditor Professional 버전 26.1 이상에서 지원됩니다.
