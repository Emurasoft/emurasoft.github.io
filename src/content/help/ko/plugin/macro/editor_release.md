# Editor\_Release

플러그 인의 참조 수를 감소시킵니다. 이 인라인 함수를 사용하거나 [EE\_RELEASE](../message/ee_release) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
int Editor_Release( HWND hwnd, HINSTANCE hInstance );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`hInstance`

플러그 인의 인스턴스 핸들을 지정합니다.

## 반환 값

반환 값은 감소된 후의 플러그 인 참조 수입니다. 반환 값이 0 이하이면 지정한 플러그 인을 EmEditor에서 안전하게 언로드할 수 있습니다.

## 예시

다음 예시는 플러그 인 자신의 참조 수를 늘렸다가 다시 줄입니다. 스레드가 실행되는 동안처럼 한동안 EmEditor가 플러그 인을 언로드하면 안 되는 경우에 사용하십시오.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const int nRef = Editor_AddRef( hwndView, EEGetInstanceHandle() );   // 이제부터 플러그 인은 로드된 상태로 유지되어야 함
	const int nRef2 = Editor_Release( hwndView, EEGetInstanceHandle() );   // 이제 플러그 인을 언로드해도 됨

	WCHAR sz[80];
	swprintf_s( sz, L"With the reference: %d, without it: %d", nRef, nRef2 );
	Editor_SetStatusW( hwndView, sz );
}
```
