# Editor\_DoIdle

도구 모음, 창 제목, 탭 등을 새로 고칩니다. 이 인라인 함수를 사용하거나 [EE\_DO\_IDLE](../message/ee_do_idle) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
void Editor_DoIdle( HWND hwnd, BOOL bResetTab );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`bResetTab`

탭을 다시 설정합니다.

## 반환 값

반환 값은 사용되지 않습니다.

## 예시

다음 예시는 1부터 5까지의 숫자를 삽입하고, 숫자를 삽입할 때마다 도구 모음과 제목을 새로 고칩니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	for( int i = 1; i <= 5; i++ ){
		WCHAR sz[20];
		swprintf_s( sz, L"%d ", i );
		Editor_InsertW( hwndView, sz );
		Editor_DoIdle( hwndView, FALSE );
		Sleep( 200 );
	}
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.
