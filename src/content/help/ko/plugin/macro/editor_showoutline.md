# Editor\_ShowOutline

개요를 표시하거나 숨깁니다. 이 인라인 함수를 사용하거나 [EE\_SHOW\_OUTLINE](../message/ee_show_outline) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
void Editor_ShowOutline( HWND hwnd, WPARAM nFlags );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nFlags`

다음 값 중 하나를 지정합니다.

| 값 | 의미 |
| --- | --- |
| SHOW\_OUTLINE\_SHOW | 개요를 표시합니다. |
| SHOW\_OUTLINE\_HIDE | 개요를 숨깁니다. |

## 반환 값

반환 값은 사용되지 않습니다.

## 버전

EmEditor Professional 버전 6.00 이상에서 지원됩니다.
