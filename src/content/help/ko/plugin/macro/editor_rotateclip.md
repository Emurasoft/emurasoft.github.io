# Editor\_RotateClip

클립보드 기록에서의 현재 위치를 순환합니다. 이 인라인 함수를 사용하거나 [EE\_CLIP\_HISTORY](../message/ee_clip_history) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
Editor_RotateClip( HWND hwnd, int iDirection );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`iDirection`

클립보드 기록에서 현재 위치를 순환할 방향을 지정합니다.

## 반환 값

성공하면 반환 값은 1입니다. 메시지가 실패하면 반환 값은 -1입니다.

## 버전

EmEditor 버전 9.00 이상에서 지원됩니다.
