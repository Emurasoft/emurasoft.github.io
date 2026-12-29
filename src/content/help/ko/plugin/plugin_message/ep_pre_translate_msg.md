# EP\_PRE\_TRANSLATE\_MSG

각 Windows 메시지가 변환되기 전에 호출됩니다.

```
EP_PRE_TRANSLATE_MSG
hwnd = hwndView;
wParam = 0;
lParam = (LPARAM) (MSG*) pMsg;
```

## 매개 변수

`hwndView`

EmEditor 보기의 창 핸들입니다.

`pMsg`

변환되기 전의 창 메시지에 대한 포인터입니다.

## 반환 값

반환 값이 TRUE이면 메시지는 더 이상 변환되거나 디스패치되지 않으며 나머지 플러그 인에도 보내지지 않습니다. 반환 값이 FALSE이면 EmEditor는 메시지를 계속 처리합니다.

[프레임워크](../framework/index)를 사용하는 경우에는 이 메시지가 오면 클래스의 `PreTranslateMessage` 함수가 호출됩니다. 예시는 [키 처리 (튜토리얼)](../tutorial/keys)을 참조하십시오.

## 버전

버전 6.00 이상에서 지원됩니다.
