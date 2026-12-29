# Editor\_Help

도움말의 지정한 페이지를 표시합니다. 이 인라인 함수를 사용하거나 [EE\_HELP](../message/ee_help) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
void Editor_Help( HWND hwnd, LPCWSTR szPageURL );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`szPageURL`

도움말의 최상위를 기준으로 한 도움말 페이지의 상대 경로를 지정합니다(예: `plugin/index.html`). 전체 URL은 사용할 수 없습니다. 이 매개 변수가 NULL이면 도움말의 첫 페이지가 표시됩니다.

## 반환 값

반환 값은 사용되지 않습니다.

## 예시

다음 예시는 EmEditor 도움말의 플러그 인 참조를 엽니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_Help( hwndView, L"plugin/index.html" );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

EmEditor 버전 7.00 이상에서 지원됩니다.
