# Editor\_CustomBarOpen

사용자 지정 모음을 엽니다. 같은 위치에 다른 사용자 지정 모음이 이미 열려 있으면 새 사용자 지정 모음이 탭으로 추가됩니다. 같은 클라이언트 창의 사용자 지정 모음이 이미 열려 있으면 EmEditor는 그 사용자 지정 모음을 맨 앞으로 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_CUSTOM\_BAR\_OPEN](../message/ee_custom_bar_open) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
UINT Editor_CustomBarOpen( HWND hwnd, CUSTOM_BAR_INFO* pCustomBarInfo );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pCustomBarInfo`

[CUSTOM\_BAR\_INFO 구조체](../structure/custom_bar_info)에 대한 포인터입니다.

## 반환 값

반환 값은 사용자 지정 모음 ID이며, Editor\_CustomBarClose 인라인 함수로 사용자 지정 모음을 닫을 때 필요합니다. 메시지가 실패하면 반환 값은 0입니다. 같은 클라이언트 창의 사용자 지정 모음이 이미 열려 있으면 그 사용자 지정 모음의 ID를 반환합니다.

## 예시

예시는 [사용자 지정 모음 (튜토리얼)](../tutorial/custom_bar)을 참조하십시오.

## 버전

EmEditor Professional 버전 6.00 이상에서 지원됩니다.
