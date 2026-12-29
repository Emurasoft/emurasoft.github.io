# Editor\_InsertStringW

현재 커서 위치에 유니코드 문자열을 삽입합니다. 현재 속성에 따라 기존 문자열을 덮어쓸 수 있습니다. 이 인라인 함수를 사용하거나 [EE\_INSERT\_STRINGW](../message/ee_insert_stringw) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
void Editor_InsertStringW( HWND hwnd, LPCWSTR szString, bool bKeepDestReturnType = false );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`szString`

삽입할 문자열을 지정합니다.

`bKeepDestReturnType`

대상의 줄 바꿈 유형(CR만, LF만 또는 CR과 LF 모두)을 유지하도록 지정합니다. 이 매개 변수를 생략하면 EmEditor는 szString 매개 변수에 지정된 줄 바꿈 유형을 유지합니다.

## 반환 값

반환 값은 사용되지 않습니다.

## 예시

다음 예시는 선택한 텍스트를 큰따옴표로 묶습니다. 덮어쓰기 모드에서는 선택 영역 뒤의 문자도 덮어씁니다. 항상 텍스트를 삽입하려면 [Editor\_InsertW](editor_insertw)를 사용하십시오.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
	if( nSize <= 1 )  return;   // 선택한 텍스트가 없음
	std::vector<WCHAR> buf( nSize );
	Editor_GetSelTextW( hwndView, nSize, buf.data() );
	const std::wstring str = std::wstring( L"\"" ) + buf.data() + L"\"";
	Editor_InsertStringW( hwndView, str.c_str() );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.
