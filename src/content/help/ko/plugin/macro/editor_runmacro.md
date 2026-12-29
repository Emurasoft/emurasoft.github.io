# Editor\_RunMacro

매크로를 실행합니다. 이 인라인 함수를 사용하거나 [EE\_RUN\_MACRO](../message/ee_run_macro) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
HRESULT Editor_RunMacro( HWND hwnd, UINT nFlags, UINT nDefMacroLang, LPCWSTR pszMacroFile, LPCWSTR pszText, const POINT_PTR* pptOrgPos, const POINT_PTR* pptCodePos, POINT_PTR* pptErrorPos, HGLOBAL* phstrResult );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nFlags`

다음 값 중 하나를 지정하며, MACRO\_SYNC\_ONLY와 조합할 수 있습니다.

| 값 | 의미 |
| --- | --- |
| RUN\_FILE | pszMacroFile 매개 변수가 유효합니다. |
| RUN\_TEXT | pszText 매개 변수가 유효합니다. |
| MACRO\_SYNC\_ONLY | 매크로를 동기적으로 실행합니다. 버전 22.2 이상에서 지원됩니다. |

`nDefMacroLang`

다음 값 중 하나를 지정합니다.

| 값 | 의미 |
| --- | --- |
| MACRO\_LANG\_JSCRIPT | 매크로가 JScript입니다. |
| MACRO\_LANG\_V8 | 매크로가 V8입니다. 버전 22.1 이상에서 지원됩니다. |
| MACRO\_LANG\_VBSCRIPT | 매크로가 VBScript입니다. |
| MACRO\_LANG\_UNKNOWN | 매크로 언어를 알 수 없습니다. |

`pszMacroFile`

실행할 매크로 파일의 경로와 파일 이름을 지정합니다.

`pszText`

실행할 메모리상의 매크로 텍스트를 지정합니다.

`pptOrgPos`

매크로가 `Interface` 개체의 `x` 및 `y` 속성으로 읽는 위치를 0부터 시작하는 값으로 지정합니다. 매크로는 1부터 시작하는 값을 받습니다. 필요하지 않으면 NULL을 지정하십시오.

`pptCodePos`

문서에서 매크로 텍스트가 있는 위치를 0부터 시작하는 값으로 지정합니다. EmEditor는 이 위치를 오류의 위치에 더합니다. 텍스트가 문서의 일부가 아니면 NULL을 지정하십시오.

`pptErrorPos`

반환 값이 S\_EDIT\_TEMP이면 오류의 0부터 시작하는 위치를 받습니다. 그렇지 않으면 두 멤버가 모두 -1로 설정됩니다. 이 매개 변수는 NULL일 수 있습니다.

`phstrResult`

매크로가 반환하는 출력 문자열의 핸들을 받습니다. 이 함수를 호출하기 전에 변수를 NULL로 초기화하십시오. 호출자는 GlobalFree 함수를 사용하여 이 핸들을 해제해야 합니다.

## 반환 값

반환 값은 다음 값 중 하나입니다.

| 값 | 의미 |
| --- | --- |
| S\_OK | 매크로가 실행되었습니다. 매크로에서 오류가 발생했으면 EmEditor가 대화 상자에 오류를 표시하며, 이 경우에도 반환 값은 S\_OK입니다. |
| S\_ASYNC | 매크로가 시작되었지만 아직 끝나지 않았습니다. 이 값은 MACRO\_SYNC\_ONLY를 지정하지 않은 경우에만 반환됩니다. |
| S\_EDIT\_TEMP | 매크로 오류가 발생하여 사용자가 대화 상자에서 **편집**을 클릭했지만, 소스 코드가 텍스트 파일에 있지 않습니다. 호출자는 pptErrorPos 매개 변수가 제공하는 정보에 따라 커서 위치를 설정하여 소스 파일을 열어야 합니다. |
| E\_FAIL 또는 다른 음수 값 | 매크로를 실행할 수 없었습니다. |

매크로를 실행할 수 없었는지 확인하려면 FAILED( hr )를 사용하십시오. MACRO\_SYNC\_ONLY를 지정하지 않으면 매크로가 끝나기 전에 함수가 반환될 수 있습니다. 이 경우 반환 값은 S\_ASYNC일 수 있으며, 오류 위치와 출력 문자열은 반환되지 않습니다.

## 예시

다음 예시는 문서의 줄을 정렬하는 V8 매크로를 실행합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	LPCWSTR pszMacro =
		L"document.selection.SelectAll();\r\n"
		L"const lines = document.selection.Text.split( /\\r\\n|\\r|\\n/ );\r\n"
		L"const last = lines[lines.length - 1] === \"\" ? lines.pop() : null;\r\n"   // 텍스트가 줄 바꿈으로 끝납니다
		L"lines.sort();\r\n"
		L"if( last !== null )  lines.push( last );\r\n"
		L"document.selection.Text = lines.join( \"\\r\\n\" );\r\n";
	Editor_RunMacro( hwndView, RUN_TEXT | MACRO_SYNC_ONLY, MACRO_LANG_V8, NULL, pszMacro, NULL, NULL, NULL, NULL );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

EmEditor 버전 9.00 이상에서 지원됩니다.
