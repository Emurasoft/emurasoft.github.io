# Editor\_GetPageSize

페이지 크기를 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_PAGE\_SIZE](../message/ee_get_page_size) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
void Editor_GetPageSize( HWND hwnd, SIZE_PTR* psizePage );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`psizePage`

페이지 크기를 받을 [SIZE\_PTR 구조체](../structure/size_ptr)에 대한 포인터입니다. 페이지 크기는 현재 EmEditor 창 크기에서 한 페이지에 표시할 수 있는 줄 수와 열 수의 쌍입니다.

## 반환 값

반환 값은 사용되지 않습니다.

## 예시

다음 예시는 창에 들어가는 줄 수를 표시합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	SIZE_PTR size;
	Editor_GetPageSize( hwndView, &size );
	WCHAR sz[80];
	swprintf_s( sz, L"%Id lines and %Id columns fit in the window.", size.cy, size.cx );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.
