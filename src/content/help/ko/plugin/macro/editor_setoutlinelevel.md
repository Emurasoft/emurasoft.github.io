# Editor\_SetOutlineLevel

지정한 논리 줄의 윤곽 수준을 설정합니다. 이 인라인 함수를 사용하거나 [EE\_SET\_OUTLINE\_LEVEL](../message/ee_set_outline_level) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
int Editor_SetOutlineLevel( HWND hwnd, INT_PTR nLogicalLine, int nLevel );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nLogicalLine`

0부터 시작하는 논리 줄을 지정합니다.

`nLevel`

윤곽 수준을 지정합니다. 첫 번째 수준은 0이고 최대 수준은 31입니다. 수준을 표시하려면 수준을 설정한 후 [`Editor_ShowOutline`](editor_showoutline)을 호출하십시오.

## 반환 값

반환 값은 지정한 논리 줄의 이전 윤곽 수준입니다. 오류가 발생하면 반환 값은 -1입니다. 문서가 디스크 기반 모드(EI\_IS\_LARGE\_DOC가 TRUE를 반환하는 경우) 또는 빠른 보기 모드로 열려 있는 경우에도 오류가 발생합니다.

EmEditor의 윤곽 모음 또는 윤곽 가이드가 열려 있으면 EmEditor가 직접 수준을 계산하여, 설정한 수준을 바꿉니다.

## 예시

다음 예시는 텍스트의 윤곽을 만듭니다. `# `는 섹션을 시작하고, `## `는 하위 섹션을 시작합니다. 다음 줄의 수준이 더 높으면 줄을 축소할 수 있습니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{

	int nLevel = 0;   // 마지막 제목 아래에 있는 텍스트의 수준
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	for( UINT_PTR y = 0; y < nLines; y++ ){
		WCHAR sz[8] = { 0 };
		GET_LINE_INFO gli = { 0 };
		gli.flags = FLAG_LOGICAL;
		gli.yLine = y;
		gli.cch = _countof( sz );   // 줄의 시작 부분만으로 충분
		Editor_GetLineW( hwndView, &gli, sz );
		if( wcsncmp( sz, L"# ", 2 ) == 0 ){
			Editor_SetOutlineLevel( hwndView, y, 0 );
			nLevel = 1;
		}
		else if( wcsncmp( sz, L"## ", 3 ) == 0 ){
			Editor_SetOutlineLevel( hwndView, y, 1 );
			nLevel = 2;
		}
		else {
			Editor_SetOutlineLevel( hwndView, y, nLevel );
		}
	}
	Editor_ShowOutline( hwndView, SHOW_OUTLINE_SHOW );   // displays the new levels
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

EmEditor Professional 버전 6.00 이상에서 지원됩니다.
