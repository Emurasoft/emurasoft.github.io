# 안정적인 플러그 인 만들기 (튜토리얼)

플러그 인은 EmEditor 안에서 실행됩니다. 플러그 인의 오류로 인해 EmEditor가 종료되어 사용자가 텍스트를 잃을 수 있습니다. 이 페이지에서는 가장 흔한 실수를 피하는 방법을 보여 줍니다. 오류가 발생한 위치를 찾으려면 [플러그 인에서 오류가 발생하면 (튜토리얼)](crash)을 참조하십시오. {{win}}

## 예외를 처리하려면

C++ 라이브러리의 함수는 메모리가 부족한 경우 등에 예외를 발생시킵니다. 예외가 클래스의 함수 밖으로 나가면 안 됩니다.

다음 예시는 모든 줄의 숫자를 더합니다. 줄이 숫자가 아니면 `std::stoull`이 예외를 발생시킵니다.

```cpp
#include <stdexcept>

static UINT64 SumNumbers( HWND hwndView )
{
	UINT64 nSum = 0;
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	for( UINT_PTR y = 0; y < nLines; y++ ){
		const std::wstring str = GetLine( hwndView, y );
		if( !str.empty() )  nSum += std::stoull( str );   // 줄이 숫자가 아니면 예외가 발생
	}
	return nSum;
}

void CMyFrame::OnCommand( HWND hwndView )
{
	try {
		Editor_SetStatusW( hwndView, std::to_wstring( SumNumbers( hwndView ) ).c_str() );
	}
	catch( const std::bad_alloc& ){
		MessageBoxW( m_hWnd, L"There is not enough memory.", L"My Plug-in", MB_OK | MB_ICONSTOP );
	}
	catch( const std::exception& ){
		MessageBoxW( m_hWnd, L"A line is not a number.", L"My Plug-in", MB_OK | MB_ICONSTOP );
	}
}
```

`GetLine` 함수는 [줄 다루기 (튜토리얼)](lines)에 있습니다.

## 이벤트에서 텍스트 변경하기

플러그 인은 `EVENT_CHANGE`가 발생했을 때 텍스트를 변경할 수 있습니다. 플러그 인이 이벤트를 처리하는 동안에는 플러그 인 자신의 변경에 대해 새 이벤트가 보통 발생하지 않으므로 무한 루프가 되지 않습니다. 모음에 표시한 목록을 업데이트하는 등 이러한 변경에 맞춘 처리가 필요하면 같은 함수에서 처리하십시오.

다음 예시는 전각 공백을 공백 두 개로 바꿉니다.

```cpp
void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( !( nEvent & EVENT_CHANGE ) )  return;

	Editor_FindReplace( hwndView, FLAG_REPLACE_ALL | FLAG_FIND_CASE | FLAG_FIND_NO_PROMPT, L"\u3000", L"  ", NULL, NULL );
}
```

사용자가 **실행 취소**를 선택하면 `EVENT_CHANGE`가 다시 발생하고, 이 예시는 텍스트를 다시 바꿉니다. 따라서 사용자는 이러한 변경을 실행 취소할 수 없습니다. 이전 문자가 텍스트에 절대로 있어서는 안 되는 경우에만 이렇게 하십시오.

## EmEditor가 유휴 상태일 때 작업하기

일부 이벤트는 키를 누를 때마다 발생합니다. 이때는 변경되었다는 사실만 기억해 두고, `EVENT_IDLE`이 발생할 때 작업을 하십시오.

```cpp
void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( nEvent & ( EVENT_CHANGE | EVENT_DOC_SEL_CHANGED ) ){
		m_bUpdate = true;    // 기억만 해 둠
	}
	if( ( nEvent & EVENT_IDLE ) && m_bUpdate ){
		m_bUpdate = false;
		WCHAR sz[80];
		swprintf_s( sz, L"%Iu lines", Editor_GetLines( hwndView, POS_LOGICAL_W ) );
		Editor_SetStatusW( hwndView, sz );
	}
}

void CMyFrame::OnCommand( HWND hwndView )
{
}
```

클래스에 다음 줄을 추가합니다.

```cpp
bool m_bUpdate = true;
```

## 확인 목록

- `Editor_GetLineW`, `Editor_GetTextW` 등 버퍼를 사용하는 함수의 반환 값을 확인하고, 먼저 버퍼의 크기를 가져오십시오.
- 경로는 `MAX_PATH`보다 길 수 있습니다. `EI_GET_FILE_NAME_EX`는 길이에 관계없이 경로를 반환합니다. [STRING\_BUF](../structure/string_buf)를 참조하십시오.
- 구조체의 모든 필드를 0으로 설정하고 `cbSize`를 설정하십시오. `COMPARE_INFO ci = { 0 }; ci.cbSize = sizeof( ci );`
- 문서의 인덱스를 저장해 두지 마십시오. 사용자가 탭을 이동하거나 닫으면 바뀝니다. 핸들(`HEEDOC`)을 저장하십시오.
- `hwndView`를 전역 변수에 저장해 두지 마십시오. 창이 여러 개 있을 수 있습니다. [플러그 인과 여러 창 (튜토리얼)](windows)을 참조하십시오.
- `EVENT_CLOSE_FRAME`이 발생하면 창을 소멸시키고, 타이머를 중지하고, 스레드가 끝날 때까지 기다리십시오.
- 빈 문서, 읽기 전용 파일, 여러 선택 영역, CSV 모드 및 빠른 보기 모드에서 플러그 인을 테스트하십시오.

## 참조

- [빌드 및 디버그 (튜토리얼)](build_debug)
- [플러그 인이 작동하지 않으면 (튜토리얼)](troubleshoot)
- [백그라운드에서 긴 작업 실행 (튜토리얼)](thread)
- [큰 파일 다루기 (튜토리얼)](large_files)
- [플러그 인에서 오류가 발생하면 (튜토리얼)](crash)
- [플러그 인 속도 높이기 (튜토리얼)](speed)
