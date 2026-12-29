# 플러그 인 속도 높이기 (튜토리얼)

작은 파일에서 잘 작동하는 플러그 인도 100,000줄에서는 느릴 수 있습니다. 대개 코드 몇 줄이 원인입니다. 이 페이지에서는 어떤 방법이 빠른지 보여 줍니다. 예시에서는 [유용한 도우미 함수 (튜토리얼)](helpers)의 `EditorHelpers.h` 파일을 사용합니다. {{win}}

## 텍스트를 한 번에 변경하려면

다음 예시는 각 줄의 시작 부분에 `> `를 삽입합니다. 이해하기는 쉽지만 느립니다. EmEditor가 줄마다 커서를 이동하고, 텍스트를 그리고, **실행 취소** 단계를 기록하기 때문입니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	for( UINT_PTR y = 0; y < nLines; y++ ){
		MoveCursor( hwndView, 0, y );
		InsertText( hwndView, L"> " );
	}
}
```

다음 예시의 결과도 같습니다. 전체 텍스트를 읽고, 메모리에서 새 텍스트를 만든 다음, 한 번에 삽입합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const std::wstring str = GetText( hwndView );
	std::wstring strNew;
	strNew.reserve( str.length() + str.length() / 4 );
	size_t nStart = 0;
	for( ;; ){
		const size_t nEnd = str.find( L'\n', nStart );
		strNew += L"> ";
		strNew.append( str, nStart, nEnd == std::wstring::npos ? nEnd : nEnd + 1 - nStart );
		if( nEnd == std::wstring::npos )  break;
		nStart = nEnd + 1;
	}
	Editor_ExecCommand( hwndView, EEID_EDIT_SELECT_ALL );
	InsertText( hwndView, strNew );   // 변경도 한 번, 실행 취소도 한 단계
}
```

EmEditor가 직접 할 수 있는 변경이면 한 번만 호출하면 됩니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_FindReplace( hwndView, FLAG_REPLACE_ALL | FLAG_FIND_REG_EXP | FLAG_FIND_NO_PROMPT, L"^", L"> ", NULL, NULL );
}
```

다음은 빠른 컴퓨터에서 테스트한 시간입니다. 다른 컴퓨터에서는 숫자가 다르지만 비율은 비슷합니다.

| 방법 | 10,000줄 | 100,000줄 |
| --- | --- | --- |
| 줄마다 한 번씩 변경 | 8.5초 | 측정하지 않음 |
| 줄마다 한 번씩 변경, `Editor_Redraw` 사용 | 1.2초 | 9.5초 |
| 전체 텍스트를 읽고 한 번에 삽입 | 0.005초 | 0.03초 |
| `Editor_FindReplace` | 0.005초 | 0.03초 |

- 플러그 인이 여러 곳을 따로따로 변경해야 하면 `EditorHelpers.h`의 `CManyChanges` 클래스를 사용하십시오. 이 클래스는 [`Editor_Redraw`](../macro/editor_redraw)로 다시 그리기를 끄고, 변경을 **실행 취소** 한 단계로 묶습니다.
- 텍스트의 일부만 변경되면 그 부분만 선택하여 바꾸십시오. 전체 텍스트를 바꾸면 책갈피가 없어질 수 있습니다.
- 검색 함수에 대해서는 [찾기 및 바꾸기 (튜토리얼)](search)을 참조하십시오.

## 텍스트를 한 번에 읽으려면

몇 줄만 필요하면 [`Editor_GetLineW`](../macro/editor_getlinew)가 알맞습니다. 모든 줄이 필요하면 [`Editor_GetTextW`](../macro/editor_gettextw)로 전체 텍스트를 읽고 메모리에서 처리하십시오. 1,000,000줄에서 1.2초 걸리던 작업이 이 방법으로는 0.12초 걸렸습니다.

다음 예시는 가장 긴 줄을 찾습니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const std::wstring str = GetText( hwndView );
	size_t nLine = 1, nLongest = 1, cchLongest = 0;
	for( LPCWSTR p = str.c_str(); ; nLine++ ){
		const size_t cch = wcscspn( p, L"\r\n" );   // 줄의 길이
		if( cch > cchLongest ){
			cchLongest = cch;
			nLongest = nLine;
		}
		p += cch;
		if( *p == 0 )  break;
		p += ( p[0] == L'\r' && p[1] == L'\n' ) ? 2 : 1;   // CR+LF는 개행 하나
	}
	SetStatus( hwndView, L"Line %Iu is the longest line (%Iu characters).", nLongest, cchLongest );
}
```

전체 텍스트에는 문자마다 2바이트의 메모리가 필요합니다. 매우 큰 파일은 텍스트를 나누어 읽으십시오. [큰 파일 다루기 (튜토리얼)](large_files)을 참조하십시오.

## 이벤트마다 작업하지 않기

`OnEvents`는 키를 누를 때마다, 그리고 커서가 이동할 때마다 실행됩니다. 이 함수가 오래 걸리면 입력이 느려집니다.

- 먼저 `nEvent`를 확인하고, 필요한 이벤트가 아니면 즉시 함수에서 반환하십시오.
- 텍스트를 바탕으로 무언가를 계산해야 하면 이벤트에서는 텍스트가 변경되었다는 사실만 기억해 두십시오. 계산은 `EVENT_IDLE`이 발생할 때 하거나, 마지막으로 변경하고 잠시 지난 후에 하십시오. [안정적인 플러그 인 만들기 (튜토리얼)](reliable)과 [타이머와 지연 실행 (튜토리얼)](timer)을 참조하십시오.
- `QueryStatus`도 자주 실행됩니다. 이미 알고 있는 값을 반환하십시오. 이 함수에서 파일을 읽지 마십시오.

## 긴 작업

그래도 작업이 1초 넘게 걸리면 사용자가 작업을 계속할 수 있도록 계산을 스레드로 옮기십시오. 스레드에서는 문서를 사용하면 안 됩니다. [백그라운드에서 긴 작업 실행 (튜토리얼)](thread)을 참조하십시오.

## 시간을 측정하려면

코드를 변경하기 전과 후에 측정하십시오. 디버그 버전은 훨씬 느리므로 플러그 인의 릴리스 버전을 사용하십시오.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	LARGE_INTEGER nFrequency, nStart, nEnd;
	QueryPerformanceFrequency( &nFrequency );
	QueryPerformanceCounter( &nStart );

	const std::wstring str = GetText( hwndView );   // 측정할 코드

	QueryPerformanceCounter( &nEnd );
	SetStatus( hwndView, L"%.1f ms", ( nEnd.QuadPart - nStart.QuadPart ) * 1000.0 / nFrequency.QuadPart );
}
```

Visual Studio의 프로파일러는 어떤 함수에서 시간이 걸리는지 보여 줍니다. **디버그** 메뉴의 **성능 프로파일러**로 시작하십시오.

## 참조

- [큰 파일 다루기 (튜토리얼)](large_files)
- [백그라운드에서 긴 작업 실행 (튜토리얼)](thread)
- [실행 취소와 여러 변경 묶기 (튜토리얼)](undo)
- [안정적인 플러그 인 만들기 (튜토리얼)](reliable)
