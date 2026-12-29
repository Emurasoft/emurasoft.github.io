# 이벤트 처리 (튜토리얼)

EmEditor는 사용자가 커서를 이동하거나, 텍스트를 변경하거나, 파일을 여는 등의 작업을 하면 `OnEvents`를 호출합니다. {{win}}

## 정보를 항상 표시하려면

다음 플러그 인은 선택한 문자의 수를 상태 표시줄에 표시합니다. 사용자는 같은 명령으로 이 기능을 켜고 끌 수 있습니다.

```cpp
static bool s_bOn = false;

void CMyFrame::OnCommand( HWND hwndView )
{
	s_bOn = !s_bOn;
	if( !s_bOn )  Editor_SetStatusW( hwndView, L"" );
}

BOOL CMyFrame::QueryStatus( HWND hwndView, LPBOOL pbChecked )
{
	*pbChecked = s_bOn;
	return TRUE;
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( s_bOn && ( nEvent & ( EVENT_SEL_CHANGED | EVENT_DOC_SEL_CHANGED ) ) ){
		const UINT_PTR nLen = Editor_GetSelLength( hwndView );
		WCHAR sz[80];
		swprintf_s( sz, L"%Iu characters are selected.", nLen );
		Editor_SetStatusW( hwndView, sz );
	}
}
```

한 번의 호출로 여러 이벤트가 전달될 수 있으므로 각 이벤트를 `==`가 아니라 `&`로 검사하십시오. 모든 이벤트의 목록은 [이벤트](../event/index) 페이지에 있습니다.

## 파일을 저장하기 전에 작업을 하려면

```cpp
void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( nEvent & EVENT_SAVING ){
		HEEDOC hDoc = (HEEDOC)lParam;
		WCHAR szPath[MAX_PATH] = { 0 };
		Editor_DocInfoEx( hwndView, hDoc, EI_GET_FILE_NAMEW, (LPARAM)szPath );
		WCHAR sz[MAX_PATH + 40];
		swprintf_s( sz, L"Saving %s\r\n", szPath );
		Editor_OutputString( hwndView, sz, FLAG_OPEN_OUTPUT );
	}
}
```

## 사용할 이벤트

| 시점 | 이벤트 |
| --- | --- |
| 텍스트가 변경되었을 때 | `EVENT_CHANGE` |
| 사용자가 문자를 입력했을 때 | `EVENT_CHAR` |
| 커서가 이동했을 때 | `EVENT_CARET_MOVED` |
| 사용자가 다른 탭을 선택했을 때 | `EVENT_DOC_SEL_CHANGED` |
| 파일을 열었을 때 | `EVENT_FILE_OPENED` |
| 파일을 저장하기 직전 | `EVENT_SAVING` |
| 탭을 닫기 직전 | `EVENT_DOC_CLOSE` |
| 구성이 변경되었을 때 | `EVENT_CONFIG_CHANGED` |
| 창이 만들어졌을 때 또는 닫히기 직전 | `EVENT_CREATE_FRAME`, `EVENT_CLOSE_FRAME` |
| EmEditor가 유휴 상태일 때 | `EVENT_IDLE` |

## 편집기의 속도를 유지하려면

`EVENT_CHANGE`와 `EVENT_CARET_MOVED`는 사용자가 키를 누를 때마다 발생합니다. 이때는 간단한 작업만 하십시오. 작업에 시간이 더 걸리면 플래그만 설정해 두고 `EVENT_IDLE`이 발생할 때 작업을 하십시오. [사용자 지정 모음 (튜토리얼)](custom_bar)에 예시가 있습니다.

`EVENT_CREATE`와 `EVENT_CLOSE`는 프레임워크가 직접 사용하므로 클래스에 전달되지 않습니다. `EVENT_CREATE_FRAME`과 `EVENT_CLOSE_FRAME`을 사용하십시오.

## 참조

- [이벤트](../event/index)
- [Editor\_GetSelLength](../macro/editor_getsellength)
- [입력한 문자에 반응하기 (튜토리얼)](typing)
- [키 처리 (튜토리얼)](keys)
- [안정적인 플러그 인 만들기 (튜토리얼)](reliable)
- [이벤트의 순서 (튜토리얼)](event_order)
- [타이머와 지연 실행 (튜토리얼)](timer)
