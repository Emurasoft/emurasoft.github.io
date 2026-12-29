# 큰 파일 다루기 (튜토리얼)

많은 사람이 매우 큰 파일을 열 수 있기 때문에 EmEditor를 사용합니다. 작은 파일에서 잘 작동하는 플러그 인도 파일이 수 기가바이트이면 느려지거나 메모리를 너무 많이 사용할 수 있습니다. {{win}}

## 어떤 방법이 빠른가

다음은 524,288줄로 테스트한 시간입니다. 각 방법으로 `ERROR`로 시작하는 줄의 수를 셌습니다.

| 방법 | 시간 |
| --- | --- |
| `Editor_FindReplace`로 한 번 검색 | 0.01초 |
| `Editor_GetTextW`로 전체 텍스트를 복사 | 0.01초 |
| 줄마다 `Editor_GetLineW`를 호출 | 0.2초 |

- **검색**에는 텍스트를 넣을 메모리가 필요 없으므로 큰 파일에 가장 알맞은 방법입니다.
- **전체 텍스트의 복사본**에는 문자마다 2바이트가 필요합니다. 1GB의 영어 파일이면 약 2GB의 메모리가 필요합니다. `Editor_GetTextW`는 약 2,147,483,647자를 넘는 텍스트를 반환할 수 없습니다.
- **줄 단위 처리**에는 적은 메모리만 필요하며, 코드에서 텍스트로 무엇이든 할 수 있습니다.

## EmEditor로 개수를 세려면

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	UINT64 nTotal = 0;
	Editor_FindReplace( hwndView, FLAG_FIND_COUNT | FLAG_FIND_REG_EXP | FLAG_FIND_CASE | FLAG_FIND_NO_PROMPT, L"^ERROR", NULL, &nTotal, NULL );
	Editor_SetCaretPos( hwndView, POS_LOGICAL_W, &pt );   // 검색하면서 일치하는 문자열도 선택되었음
	WCHAR sz[80];
	swprintf_s( sz, L"%llu errors", nTotal );
	Editor_SetStatusW( hwndView, sz );
}
```

[`Editor_Sort`](../macro/editor_sort), [`Editor_ManageDuplicates`](../macro/editor_manageduplicates), [`Editor_Filter`](../macro/editor_filter), [`Editor_Convert`](../macro/editor_convert)와 같은 함수도 큰 파일에서 작동합니다.

## 한 줄씩 읽으려면

다음 예시는 모든 줄에 버퍼 하나를 사용하고, 진행률을 상태 표시줄에 표시하며, 사용자가 ESC 키를 누르면 중지합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	UINT64 nTotal = 0;
	std::vector<WCHAR> buf( 4096 );
	for( UINT_PTR y = 0; y < nLines; y++ ){
		GET_LINE_INFO gli = { 0 };
		gli.flags = FLAG_LOGICAL;
		gli.yLine = y;
		const UINT_PTR nSize = Editor_GetLineW( hwndView, &gli, NULL );
		if( nSize > buf.size() )  buf.resize( nSize );   // 다음 줄에도 같은 버퍼를 사용
		gli.cch = buf.size();
		Editor_GetLineW( hwndView, &gli, buf.data() );
		if( wcsncmp( buf.data(), L"ERROR", 5 ) == 0 )  nTotal++;

		if( y % 100000 == 0 ){
			WCHAR sz[80];
			swprintf_s( sz, L"%d%%  (Press ESC to cancel)", (int)( y * 100 / nLines ) );
			Editor_SetStatusW( hwndView, sz );
			if( GetAsyncKeyState( VK_ESCAPE ) < 0 )  return;
		}
	}
	WCHAR sz[80];
	swprintf_s( sz, L"%llu errors", nTotal );
	Editor_SetStatusW( hwndView, sz );
}
```

## 큰 숫자 사용하기

파일의 줄 수는 40억을 넘을 수 있습니다. 줄과 위치에는 `UINT_PTR` 또는 `LONG_PTR`을, 개수에는 `UINT64`를 사용하십시오. `int`나 `UINT`로는 부족합니다. 컴파일러가 경고 C4244 또는 C4267을 표시하면 이런 부분이 있는지 확인하십시오.

## 빠른 보기 모드와 디스크 기반 모드

EmEditor는 매우 큰 파일을 메모리를 적게 사용하는 방식으로 엽니다. 다음 예시는 문서가 어떤 방식을 사용하는지 표시합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const bool bFastView = Editor_Info( hwndView, EI_GET_FAST_VIEW, 0 ) > 0;
	const bool bLarge = Editor_Info( hwndView, EI_IS_LARGE_DOC, 0 ) != 0;
	const bool bReadOnly = Editor_Info( hwndView, EI_GET_READ_ONLY, 0 ) != 0;
	WCHAR sz[100];
	swprintf_s( sz, L"Fast View: %d, very large: %d, read-only: %d", bFastView, bLarge, bReadOnly );
	Editor_SetStatusW( hwndView, sz );
}
```

빠른 보기 모드에서도 플러그 인은 같은 함수로 텍스트를 읽고 변경하고, 커서를 이동하고, 검색합니다. 이 모드에서 사용할 수 없는 함수도 있으므로 반환 값을 확인하십시오.

문서가 읽기 전용이면 텍스트를 변경할 수 없습니다. 오래 걸리는 작업을 하기 전에 `EI_GET_READ_ONLY`로 확인하십시오.

## 참조

- [줄 다루기 (튜토리얼)](lines)
- [찾기 및 바꾸기 (튜토리얼)](search)
- [백그라운드에서 긴 작업 실행 (튜토리얼)](thread)
- [Editor\_Info](../macro/editor_info)
- [플러그 인 속도 높이기 (튜토리얼)](speed)
