# Editor\_UpdateToolbar

도구 모음에 버튼 상태를 업데이트합니다. 이 인라인 함수를 사용하거나 [EE\_UPDATE\_TOOLBAR](../message/ee_update_toolbar) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
Editor_UpdateToolbar( HWND hwnd, UINT nCmdID );
```

## 매개 변수

`hwnd`

보기의 창 핸들 또는 EmEditor의 프레임을 지정합니다.

`nCmdID`

플러그 인 인스턴스 핸들을 지정합니다.

## 반환 값

반환 값이 사용되지 않습니다.
