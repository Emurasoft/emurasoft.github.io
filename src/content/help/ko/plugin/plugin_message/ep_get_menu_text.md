# EP\_GET\_MENU\_TEXT

플러그 인 메뉴 항목 텍스트를 가져옵니다.

```
EP_GET_MENU_TEXT
hwnd = hwndParent;
wParam = cch;
lParam = (LPARAM) (LPWSTR) szText;
```

## 매개 변수

`hwndParent`

EmEditor 프레임 창 또는 대화 상자의 창 핸들입니다. 이 값은 NULL일 수 있습니다.

`cch`

NULL 문자를 포함하여 버퍼에 복사할 최대 문자 수를 지정합니다.

`szText`

텍스트를 받을 버퍼에 대한 포인터입니다.

## 반환 값

반환 값은 텍스트를 받을 수 있는 버퍼에 필요한 크기입니다.

## 참고

[GetMenuTextID](../exports/index) 내보내기 함수가 0을 반환하면 EmEditor는 이 메시지를 보냅니다.

[프레임워크](../framework/index)를 사용하는 경우에는 이 메시지를 처리하지 마십시오. 대신 클래스에서 `_IDS_MENU`을(를) 설정하십시오. 자세한 내용은 [CETLFrame 멤버 변수](../member_variables/index)를 참조하십시오.

프레임워크를 사용하지 않는 예시는 [프레임워크 없이 플러그 인 만들기 (튜토리얼)](../tutorial/no_framework)을 참조하십시오.
