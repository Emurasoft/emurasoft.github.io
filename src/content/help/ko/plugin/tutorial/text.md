# 텍스트 읽기 및 변경 (튜토리얼)

대부분의 플러그 인은 텍스트를 읽고, 변경하고, 다시 씁니다. [첫 번째 플러그 인 (튜토리얼)](first_plugin)의 `OnCommand` 함수를 아래의 예시로 바꾸십시오. {{win}}

## 선택한 텍스트를 변경하려면

다음 예시는 선택한 텍스트를 따옴표로 묶습니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
	std::vector<WCHAR> buf( nSize + 1 );
	Editor_GetSelTextW( hwndView, buf.size(), buf.data() );

	std::wstring str = L"\"";
	str += buf.data();
	str += L"\"";
	Editor_InsertW( hwndView, str.c_str(), true );
}
```

많은 함수가 이런 방식으로 작동합니다. 먼저 크기를 0으로 지정하여 함수를 호출하면 버퍼에 필요한 크기가 반환됩니다. 그런 다음 버퍼를 지정하여 다시 호출합니다. 이렇게 하면 텍스트의 길이에 관계없이 안전합니다.

[`Editor_InsertW`](../macro/editor_insertw)는 선택한 텍스트를 바꾸거나, 선택한 텍스트가 없으면 텍스트를 삽입합니다. [`Editor_InsertStringW`](../macro/editor_insertstringw)도 같은 작업을 하지만, 덮어쓰기 모드에서는 커서 또는 선택 영역 뒤의 문자도 덮어씁니다.

## 전체 텍스트를 변경하려면

다음 예시는 모든 탭을 공백 네 개로 바꿉니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nSize = Editor_GetTextW( hwndView, 0, NULL );
	std::vector<WCHAR> buf( nSize + 1 );
	if( Editor_GetTextW( hwndView, buf.size(), buf.data() ) == 0 )  return;

	std::wstring strOut;
	for( LPCWSTR p = buf.data(); *p; p++ ){
		if( *p == L'\t' )  strOut += L"    ";
		else strOut += *p;
	}
	Editor_ExecCommand( hwndView, EEID_EDIT_SELECT_ALL );
	Editor_InsertW( hwndView, strOut.c_str(), true );
}
```

이 방법은 필터가 적용되어 있지 않고 문서에 머리글 줄이 없는 경우에만 사용하십시오. `Editor_GetTextW`는 CSV 문서의 머리글 줄과 필터로 숨겨진 줄도 반환하지만, `EEID_EDIT_SELECT_ALL`은 이러한 줄을 선택하지 않으므로 문서에 이러한 줄이 두 번 들어가게 됩니다.

문자열을 다른 문자열로 바꾸기만 한다면 [`Editor_FindReplace`](../macro/editor_findreplace) 함수가 더 쉽고 빠릅니다. 전체 텍스트를 사용하는 방법은 검색으로 할 수 없는 변경에만 사용하십시오. 1GB 파일을 이렇게 복사하려면 2GB가 넘는 메모리가 필요하므로, 파일이 클 수 있으면 [줄](lines) 단위로 처리하십시오.

## 텍스트의 개행

`Editor_GetTextW`와 `Editor_GetSelTextW`는 개행을 문서에 있는 그대로, 즉 CR+LF, LF만 또는 CR만으로 반환합니다. 텍스트를 삽입할 때 마지막 매개 변수에 `true`를 지정하면 텍스트의 개행이 문서의 개행으로 변경됩니다. 지정하지 않으면 개행이 그대로 삽입됩니다.

## 참조

- [줄 다루기 (튜토리얼)](lines)
- [찾기 및 바꾸기 (튜토리얼)](search)
- [Editor\_GetSelTextW](../macro/editor_getseltextw)
- [실행 취소와 여러 변경 묶기 (튜토리얼)](undo)
- [유용한 도우미 함수 (튜토리얼)](helpers)
- [클립보드와 클립보드 기록 (튜토리얼)](clipboard)
- [유용한 짧은 플러그 인 (튜토리얼)](recipes)
