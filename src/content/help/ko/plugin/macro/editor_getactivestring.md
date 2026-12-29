# Editor\_GetActiveString

마우스 포인터 위치의 활성 문자열(URL이나 메일 주소 등)을 가져옵니다. 활성 문자열이 없거나 빠른 보기 모드이면 문자열은 비어 있습니다. 이 인라인 함수를 사용하거나 [EE\_GET\_ACTIVE\_STRING](../message/ee_get_active_string) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
int Editor_GetActiveString( HWND hwnd, ACTIVE_STRING_INFO* pInfo );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pInfo`

[ACTIVE\_STRING\_INFO](../structure/active_string_info) 구조체에 대한 포인터입니다.

## 반환 값

종료 NULL 문자를 포함하여 활성 문자열을 가져오는 데 필요한 버퍼의 크기를 문자 단위로 반환합니다.

## 예시

다음 예시는 마우스 포인터 위치의 링크를 표시합니다. 마우스 포인터가 링크 위에 있을 때 바로 가기 키로 실행하십시오.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[1024] = { 0 };
	ACTIVE_STRING_INFO asi = { 0 };
	asi.cbSize = sizeof( asi );
	asi.pBuf = sz;
	asi.cchBuf = _countof( sz );
	Editor_GetActiveString( hwndView, &asi );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

버전 16.9 이상에서 지원됩니다.
