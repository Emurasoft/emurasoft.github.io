# EE\_QUERY\_STATUS

명령이 사용 가능한지 여부와 선택(체크)된 상태인지 여부 등 명령의 상태를 조회합니다. 이 메시지를 명시적으로 보내거나 [Editor\_QueryStatus](../macro/editor_querystatus) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_QUERY_STATUS
wParam = (WPARAM) (UINT) nCmdID;
lParam = (LPARAM) (BOOL*) pbChecked;
```

## 매개 변수

`nCmdID`

상태를 조회할 명령의 식별자입니다. [명령 ID](../cmdid/index)를 참조하십시오.

`pbChecked`

체크 상태를 받을 변수에 대한 포인터입니다(TRUE는 명령이 선택되었음을, FALSE는 선택되지 않았음을 나타냅니다). 이 매개 변수는 NULL일 수 없습니다. NULL이면 반환 값은 0입니다.

## 반환 값

명령을 사용할 수 있으면 반환 값은 0이 아닌 값입니다. 명령을 사용할 수 없으면 반환 값은 0입니다.
