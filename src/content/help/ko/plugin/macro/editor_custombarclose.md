# Editor\_CustomBarClose

사용자 지정 모음을 닫습니다. 이 인라인 함수를 사용하거나 [EE\_CUSTOM\_BAR\_CLOSE](../message/ee_custom_bar_close) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
BOOL Editor_CustomBarClose( HWND hwnd, UINT nCustomBarID );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nCustomBarID`

닫을 사용자 지정 모음을 지정합니다. 이 값은 Editor\_CustomBarOpen 인라인 함수의 반환 값입니다.

## 반환 값

메시지가 성공하면 반환 값은 TRUE입니다. 메시지가 실패하면 반환 값은 FALSE입니다.

## 예시

예시는 [사용자 지정 모음 (튜토리얼)](../tutorial/custom_bar)을 참조하십시오.

## 버전

EmEditor Professional 버전 6.00 이상에서 지원됩니다.
