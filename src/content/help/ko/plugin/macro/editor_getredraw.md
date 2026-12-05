# Editor\_GetRedraw

다시 그리려는 EmEditor의 변경을 허락하거나 다시 그리려는 EmEditor의 변경을 막는 flag를 검색합니다. 이 인라인 함수를 사용하거나
[EE\_GET\_REDRAW](../message/ee_get_redraw) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
Editor_GetRedraw( HWND hwnd );
```

## 매개 변수

`hwnd`

보기의 창 핸들 또는 EmEditor의 프레임을 지정합니다.

## 반환 값

반환 값이 사용되지 않습니다.

## 버전

엠에디터 프로페셔널 버전 5.00 이상에서만 지원됩니다.
