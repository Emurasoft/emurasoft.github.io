# Editor\_GetVersion

버전 번호를 반환합니다. 이 인라인 함수를 사용하거나 [EE\_GET\_VERSION](../message/ee_get_version) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
UINT Editor_GetVersion( HWND hwnd );
UINT Editor_GetVersionEx( HWND hwnd, UINT* pnProductType );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pnProductType`

부호 없는 정수 값에 대한 포인터를 지정합니다. 이 메시지는 다음 값 중 하나를 반환합니다.

| 값 | 의미 |
| --- | --- |
| VERSION\_PRO | EmEditor Professional |
| VERSION\_FREE | EmEditor Free |

## 반환 값

버전 번호를 주 버전 × 10000 + 부 버전 × 1000 + 리비전으로 반환합니다. 예를 들어 버전 번호가 25.1.907이면 반환 값은 251907입니다.

## 예시

다음 예시는 EmEditor의 버전을 표시하고 26.5 이상인지 확인합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT nVersion = Editor_GetVersion( hwndView );   // 버전 26.5.3이면 265003
	WCHAR sz[80];
	swprintf_s( sz, L"%u: %s", nVersion, nVersion >= 265000 ? L"supported" : L"not supported" );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.
