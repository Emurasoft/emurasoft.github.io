# Editor\_EditTemp

임시 텍스트를 새 문서로 만듭니다. 이 인라인 함수를 사용하거나 [EE\_EDIT\_TEMP](../message/ee_edit_temp) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
UINT Editor_EditTemp( HWND hwnd, LPCWSTR pszTempText, LPCWSTR pszTitle, LPCWSTR pszIconPath, LPCWSTR pszConfig, UINT nEncoding, const POINT_PTR* pptInitialCaret = NULL, UINT nFlags = 0 );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pszTempText`

새 문서로 열 메모리상의 임시 텍스트를 지정합니다. NULL은 지정할 수 없습니다. 빈 문서를 열려면 빈 문자열(`L""`)을 지정하십시오.

`pszTitle`

새 문서의 제목을 지정합니다. NULL은 지정할 수 없습니다.

`pszIconPath`

새 문서에 사용할 아이콘의 경로와 파일 이름을 지정합니다. 아이콘이 없으면 빈 문자열(`L""`)을 지정하십시오. NULL은 지정할 수 없습니다.

`pszConfig`

새 문서가 사용할 구성의 이름을 지정합니다. NULL이거나 구성이 존재하지 않으면 새 파일에 사용하는 구성이 사용됩니다.

`nEncoding`

파일의 인코딩을 지정합니다. 인코딩 상수는 ["EmEditor 매크로 참조: 인코딩 상수"](../../macro/const/const_encoding)에 나열되어 있습니다. 0이면 새 파일에 사용하는 인코딩이 사용됩니다.

`pptInitialCaret`

초기 커서 위치를 지정합니다.

`nFlags`

다음 값 중 하나를 지정합니다.

| 값 | 의미 |
| --- | --- |
| TEMP\_INFO\_OPEN | 임시 텍스트를 엽니다. |
| TEMP\_INFO\_NO\_ID | ID를 설정하지 않고 임시 텍스트를 엽니다. 이 플래그로 연 문서는 사용자가 **파일** 메뉴에서 **다른 이름으로 저장**을 선택하면 파일로 저장할 수 있습니다. 제목과 아이콘은 무시됩니다. 버전 25.4.3 이상에서 지원됩니다. |

## 반환 값

반환 값은 새 문서의 ID이며, 실패하거나 TEMP\_INFO\_NO\_ID를 지정하면 0입니다.

## 예시

다음 예시는 플러그 인의 텍스트를 새 탭에서 엽니다. 사용자가 문서를 저장하면 EmEditor는 파일을 쓰지 않고 `EVENT_TEMP_SAVING`으로 텍스트를 플러그 인에 보냅니다.

```cpp
static std::wstring s_strNote = L"Type a note here, and save it.";

void CMyFrame::OnCommand( HWND hwndView )
{
	// 문서가 아직 열려 있으면 표시합니다.
	if( m_nTempID != 0 && Editor_ActivateTemp( hwndView, m_nTempID ) != 0 )  return;
	m_nTempID = Editor_EditTemp( hwndView, s_strNote.c_str(), L"My Note", L"", L"Text", CODEPAGE_UTF8 );
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( nEvent & EVENT_TEMP_SAVING ){
		TEMP_INFO* pInfo = (TEMP_INFO*)lParam;
		if( pInfo->nID == m_nTempID && !( pInfo->nFlags & TEMP_INFO_QUIT ) && pInfo->pszTempText != NULL ){
			s_strNote = pInfo->pszTempText;
			Editor_SetStatusW( hwndView, L"The note was saved." );
		}
	}
}
```

클래스에 다음 줄을 추가합니다.

```cpp
UINT m_nTempID = 0;
```

ID는 창마다 다르므로 정적 변수가 아니라 클래스의 멤버로 둡니다.

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

EmEditor 버전 9.00 이상에서 지원됩니다.
