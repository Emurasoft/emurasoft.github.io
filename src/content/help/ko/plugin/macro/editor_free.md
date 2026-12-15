# Editor\_Free

지정한 플러그 인을 해제합니다. 이 인라인 함수를 사용하거나 [EE\_FREE](../message/ee_free) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
BOOL Editor_Free( HWND hwnd, ATOM atom );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`atom`

지정한 플러그 인 파일 이름의 아톰을 지정합니다.

## 반환 값

플러그 인이 해제되면 반환 값은 TRUE입니다. 플러그 인이 해제되지 않으면 반환 값은 FALSE입니다.
