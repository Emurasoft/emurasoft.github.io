# Editor\_RotateClip

클립보드 기록의 항목을 순환합니다. 클립보드의 내용은 새로운 첫 번째 항목으로 바뀝니다. 이 인라인 함수를 사용하거나 [EE\_CLIP\_HISTORY](../message/ee_clip_history) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
UINT Editor_RotateClip( HWND hwnd, int iDirection );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`iDirection`

순환 방향을 지정합니다. 양수이면 첫 번째(가장 최근) 항목이 클립보드 기록의 끝으로 이동합니다. 음수이면 마지막 항목이 맨 앞으로 이동합니다. 0이면 클립보드 기록은 변경되지 않습니다.

## 반환 값

성공하면 반환 값은 1입니다. 클립보드 기록이 비어 있거나 `iDirection`이 0이면 반환 값은 -1입니다.

## 버전

EmEditor 버전 9.00 이상에서 지원됩니다.
