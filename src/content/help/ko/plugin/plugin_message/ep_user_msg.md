# EP\_USER\_MSG

플러그 인에 사용자 정의 메시지를 보냅니다.

```
EP_USER_MSG
hwnd = hwndView;
wParam = wParam;
lParam = lParam;
```

## 매개 변수

`hwndView`

EmEditor 보기의 창 핸들입니다.

`wParam`

첫 번째 매개 변수입니다. 이 매개 변수의 의미는 플러그 인에 따라 다릅니다.

`lParam`

두 번째 매개 변수입니다. 이 매개 변수의 의미는 플러그 인에 따라 다릅니다.

## 반환 값

반환 값의 의미는 플러그 인에 따라 다릅니다.

## 참고

이 메시지는 다른 플러그 인이 PLUGIN\_FLAG\_USER\_MSG를 지정하여 [Editor\_ExecPlugin](../macro/editor_execplugin) 인라인 함수를 사용하거나, 매크로가 eePluginUserMessage를 지정하여 [`ExecutePlugin`](../../macro/editor/editor_executeplugin) 메서드를 사용할 때 보내집니다.

[프레임워크](../framework/index)를 사용하는 경우에는 이 메시지가 오면 클래스의 `UserMessage` 함수가 호출됩니다.

## 예시

다음 예시는 전달받은 숫자와 문자열 길이의 합계를 반환합니다.

```cpp
LRESULT CMyFrame::UserMessage( HWND hwndView, WPARAM wParam, LPARAM lParam )
{
	LPCWSTR psz = (LPCWSTR)lParam;
	return (LRESULT)( wParam + ( psz ? wcslen( psz ) : 0 ) );
}
```

더 긴 예시는 [매크로 및 플러그 인과 데이터 교환 (튜토리얼)](../tutorial/messages)에 있습니다.

## 버전

버전 15.5 이상에서 지원됩니다.
