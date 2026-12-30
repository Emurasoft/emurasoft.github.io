# EE\_INFO

EmEditor에서 사용하는 정보 매개 변수 중 하나의 값을 가져오거나 설정합니다. 이 메시지를 명시적으로 보내거나 [Editor\_Info](../macro/editor_info), [Editor\_DocInfo](../macro/editor_docinfo) 또는 [Editor\_DocInfoEx](../macro/editor_docinfoex) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_INFO
wParam = (WPARAM)(int)nCmd;
lParam = (LPARAM)lParam;
```

또는

```cpp
EE_INFO
wParam = MAKEWPARAM(nCmd, iDoc+1);
lParam = (LPARAM)lParam;
```

## 매개 변수

`nCmd`

가져오거나 설정할 매개 변수를 지정합니다. 이 매개 변수는 다음 표의 값 중 하나일 수 있습니다.

| nCmd | 의미 | lParam | 반환 값 |
| --- | --- | --- | --- |
| EI\_GET\_ENCODE | 파일을 저장할 인코딩 방법을 가져옵니다. | 사용되지 않습니다. | (int)nCP<br> 인코딩 방법. |
| EI\_SET\_ENCODE | 파일을 저장할 인코딩 방법을 설정합니다. 빠른 보기 모드에서는 효과가 없습니다. | (UINT)nCP<br> CODEPAGE\_로 시작하는 값으로 인코딩 방법을 지정합니다. | 사용되지 않습니다. |
| EI\_GET\_SIGNATURE | 유니코드/UTF-8 파일에 서명(BOM)을 추가할지 여부를 가져옵니다. | 사용되지 않습니다. | (BOOL)bSignature<br> 서명을 추가하면 TRUE. |
| EI\_SET\_SIGNATURE | 유니코드/UTF-8 파일에 서명(BOM)을 추가할지 여부를 설정합니다. | (BOOL)bSignature<br> 서명을 추가하려면 TRUE. | 사용되지 않습니다. |
| EI\_GET\_FONT\_CHARSET | 표시할 문자 집합을 가져옵니다. | 사용되지 않습니다. | (int)nCharset<br> 문자 집합. |
| EI\_SET\_FONT\_CHARSET | 표시할 문자 집합을 설정합니다. | (int)nCharset<br> CHARSET\_로 시작하는 값으로 문자 집합을 지정합니다. | 사용되지 않습니다. |
| EI\_GET\_FONT\_CP | 표시 글꼴이 사용하는 코드 페이지를 가져옵니다. | 사용되지 않습니다. | (UINT)nCP<br> 코드 페이지. |
| EI\_GET\_INPUT\_CP | 입력 언어가 사용하는 코드 페이지를 가져옵니다. | 사용되지 않습니다. | (UINT)nCP<br> 코드 페이지. |
| EI\_GET\_SHOW\_TAG | 태그를 강조 표시할지 여부를 가져옵니다. | 사용되지 않습니다. | (BOOL)bShowTag<br> 태그를 강조 표시하면 TRUE. |
| EI\_SET\_SHOW\_TAG | 태그를 강조 표시할지 여부를 설정합니다. | (BOOL)bShowTag<br> 태그를 강조 표시하려면 TRUE. | 사용되지 않습니다. |
| EI\_GET\_FILE\_NAMEA | 현재 열려 있는 파일 이름을 바이트 문자열로 가져옵니다. | (LPSTR)szFileName<br> 파일 이름을 받을 버퍼에 대한 포인터를 지정합니다. 버퍼의 길이는 종료 NULL 문자를 포함하여 MAX\_PATH 문자여야 합니다. | 사용되지 않습니다. |
| EI\_GET\_FILE\_NAME\_EX | 현재 열려 있는 파일 이름을 유니코드로 가져옵니다. 버전 20.6 이상에서 지원됩니다. | (STRING\_BUF\*)pStringBuf<br> 파일 이름을 받을 [STRING\_BUF](../structure/string_buf) 구조체에 대한 포인터를 지정합니다. | 사용되지 않습니다. |
| EI\_GET\_FILE\_NAMEW | 현재 열려 있는 파일 이름을 유니코드로 가져옵니다. 경로가 MAX\_PATH자 이상이면 빈 문자열이 됩니다. 긴 경로에는 EI\_GET\_FILE\_NAME\_EX를 사용하십시오. | (LPWSTR)szFileName<br> 파일 이름을 받을 버퍼에 대한 포인터를 지정합니다. 버퍼의 길이는 종료 NULL 문자를 포함하여 MAX\_PATH 문자여야 합니다. | 사용되지 않습니다. |
| EI\_SET\_FILE\_NAMEW | 문서의 파일 이름을 바꿉니다. EmEditor는 저장하지 않은 변경 내용을 포함하여 문서를 새 이름으로 저장하고 이전 파일을 삭제합니다. 문서가 제목 없음이면 파일을 저장하지 않고 문서의 이름만 바꿉니다. 버전 21.6 이상에서 지원됩니다. | (LPCWSTR)pszName<br> 새 파일의 전체 경로를 지정합니다. | (HRESULT)hr<br>실패하면 음수 값을 반환합니다. |
| EI\_IS\_PROPORTIONAL\_FONT | 표시 글꼴이 가변 폭 글꼴인지 여부를 가져옵니다. | 사용되지 않습니다. | (BOOL)bProportionalFont |
| EI\_GET\_NEXT\_BOOKMARK | 다음 책갈피 위치를 찾습니다. | (INT\_PTR)yLine<br> 0부터 시작하는 논리 줄을 지정합니다. 이 줄의 다음 줄부터 검색합니다. -1이면 문서의 처음부터 검색합니다. | (INT\_PTR)yLine<br> 찾은 논리 줄을 반환합니다. 찾지 못하면 -1이 반환됩니다. |
| EI\_GET\_HILITE\_FIND | 검색한 문자열을 강조 표시할지 여부를 가져옵니다. | 사용되지 않습니다. | (BOOL)bShowFindHilite |
| EI\_SET\_HILITE\_FIND | 검색한 문자열을 강조 표시할지 여부를 설정합니다. 빠른 보기 모드에서는 TRUE를 지정해도 효과가 없습니다. | (BOOL)bShowFindHilite | 사용되지 않습니다. |
| EI\_GET\_APP\_VERSIONA | 버전 이름을 ANSI 문자열로 가져옵니다. | (LPSTR)szVersionName<br> 버전 문자열을 받을 버퍼에 대한 포인터를 지정합니다. 버퍼의 길이는 종료 NULL 문자를 포함하여 MAX\_PATH 문자여야 합니다. | 사용되지 않습니다. |
| EI\_GET\_APP\_VERSIONW | 버전 이름을 유니코드 문자열로 가져옵니다. | (LPWSTR)szVersionName<br> 버전 문자열을 받을 버퍼에 대한 포인터를 지정합니다. 버퍼의 길이는 종료 NULL 문자를 포함하여 MAX\_PATH 문자여야 합니다. | 사용되지 않습니다. |
| EI\_GET\_READ\_ONLY | 문서가 읽기 전용인지 여부를 가져옵니다. | 사용되지 않습니다. | (BOOL)bReadOnly |
| EI\_IS\_WINDOW\_COMBINED | 창이 결합되어 있는지 여부를 가져옵니다. | 사용되지 않습니다. | (BOOL)bCombined |
| EI\_WINDOW\_COMBINE | 창을 결합할지 여부를 설정합니다. | (BOOL)bCombined<br> TRUE이면 창을 결합하고, FALSE이면 창을 분리합니다. | 사용되지 않습니다. |
| EI\_IS\_UNDO\_COMBINED | 삽입한 문자열을 한 번에 실행 취소할 수 있는지 여부를 가져옵니다. | 사용되지 않습니다. | (BOOL)bCombined |
| EI\_GET\_DOC\_COUNT | 현재 프레임 창에서 열려 있는 문서의 수를 가져옵니다(EmEditor Professional 5.00 이상에서만). | (int)nFlag<br> FLAG\_TAB\_INDEX (0)는 탭 수를 세고, FLAG\_REAL\_DOC\_INDEX (1)는 분할 창에서 고유한 개별 문서 수를 셉니다. | (int)nCount<br> 문서의 수를 반환하며, nFlag가 올바르지 않으면 0을 반환합니다. |
| EI\_INDEX\_TO\_DOC | 문서 인덱스를 문서 핸들로 변환합니다(EmEditor Professional 5.00 이상에서만). | 문서의 0부터 시작하는 인덱스를 지정합니다. | (HEEDOC)hDoc<br> 문서의 핸들을 반환하며, 해당하는 문서가 없으면 NULL을 반환합니다. 탭의 분할 창에 두 문서가 있으면 다른 문서가 활성 상태이더라도 첫 번째 문서를 반환합니다. |
| EI\_DOC\_TO\_INDEX | 문서 핸들을 문서 인덱스로 변환합니다. | 문서의 핸들을 지정합니다. | (int)nIndex<br> 문서의 0부터 시작하는 인덱스를 반환하며, 문서가 이 프레임 창에 없으면 -1을 반환합니다. |
| EI\_ZORDER\_TO\_DOC | 문서의 Z 순서를 문서 핸들로 변환합니다. | 문서의 0부터 시작하는 Z 순서를 지정합니다. | (HEEDOC)hDoc<br> 문서의 핸들을 반환하며, 해당하는 문서가 없으면 NULL을 반환합니다. 탭의 분할 창에 두 문서가 있으면 다른 문서가 활성 상태이더라도 첫 번째 문서를 반환합니다. |
| EI\_DOC\_TO\_ZORDER | 문서 핸들을 문서의 Z 순서로 변환합니다. | 문서의 핸들을 지정합니다. 문서는 이 프레임 창에 열려 있어야 합니다. | (int)nZOrder<br> 문서의 0부터 시작하는 Z 순서를 반환합니다. |
| EI\_GET\_ACTIVE\_INDEX | 활성 문서의 인덱스를 가져옵니다. | (int)nFlag<br> FLAG\_TAB\_INDEX (0)는 탭 인덱스를 가져오고, FLAG\_REAL\_DOC\_INDEX (1)는 분할 창에서 고유한 개별 문서 사이의 인덱스를 가져옵니다. | (int)nIndex<br> 문서의 0부터 시작하는 인덱스를 반환합니다. |
| EI\_SET\_ACTIVE\_INDEX | iDoc으로 지정한 문서를 활성화합니다. [Editor\_DocInfo](../macro/editor_docinfo)와 함께 사용하십시오. | 사용되지 않습니다. | (BOOL)bSuccess<br> 성공하면 TRUE를, 실패하면 FALSE를 반환합니다. |
| EI\_GET\_FULL\_TITLEA | 문서의 전체 제목을 ANSI 문자열로 가져옵니다. 문서가 수정되었으면 제목에 별표(\*)가 포함됩니다. | (LPSTR)szTitle<br> 문자열을 받을 버퍼를 지정합니다. 버퍼의 길이는 종료 NULL 문자를 포함하여 MAX\_PATH 문자여야 합니다. | 사용되지 않습니다. |
| EI\_GET\_FULL\_TITLEW | 문서의 전체 제목을 유니코드 문자열로 가져옵니다. 문서가 수정되었으면 제목에 별표(\*)가 포함됩니다. | (LPWSTR)szTitle<br> 문자열을 받을 버퍼를 지정합니다. 버퍼의 길이는 종료 NULL 문자를 포함하여 MAX\_PATH 문자여야 합니다. | 사용되지 않습니다. |
| EI\_GET\_SHORT\_TITLEA | 문서의 짧은 제목을 ANSI 문자열로 가져옵니다. 문서가 수정되었으면 제목에 별표(\*)가 포함됩니다. | (LPSTR)szTitle<br> 문자열을 받을 버퍼를 지정합니다. 버퍼의 길이는 종료 NULL 문자를 포함하여 MAX\_PATH 문자여야 합니다. | 사용되지 않습니다. |
| EI\_GET\_SHORT\_TITLEW | 문서의 짧은 제목을 유니코드 문자열로 가져옵니다. 문서가 수정되었으면 제목에 별표(\*)가 포함됩니다. | (LPWSTR)szTitle<br> 문자열을 받을 버퍼를 지정합니다. 버퍼의 길이는 종료 NULL 문자를 포함하여 MAX\_PATH 문자여야 합니다. | 사용되지 않습니다. |
| EI\_GET\_SAVE\_AS\_TITLEA | 문서의 전체 경로를 ANSI 문자열로 가져옵니다. 문서가 제목 없음이면 "제목 없음-1"과 같은 이름을 가져옵니다. 문서가 제목 없음인지 확인하려면 EI\_GET\_UNTITLED를 사용하십시오. | (LPSTR)szTitle<br> 문자열을 받을 버퍼를 지정합니다. 버퍼의 길이는 종료 NULL 문자를 포함하여 MAX\_PATH 문자여야 합니다. | 사용되지 않습니다. |
| EI\_GET\_SAVE\_AS\_TITLEW | 문서의 전체 경로를 유니코드 문자열로 가져옵니다. 문서가 제목 없음이면 "제목 없음-1"과 같은 이름을 가져옵니다. 문서가 제목 없음인지 확인하려면 EI\_GET\_UNTITLED를 사용하십시오. | (LPWSTR)szTitle<br> 문자열을 받을 버퍼를 지정합니다. 버퍼의 길이는 종료 NULL 문자를 포함하여 MAX\_PATH 문자여야 합니다. | 사용되지 않습니다. |
| EI\_MOVE\_ORDER | iDoc으로 지정한 문서의 탭을 이동합니다. | 대상 탭의 0부터 시작하는 인덱스를 지정합니다. | 사용되지 않습니다. |
| EI\_CLOSE\_DOC | 문서를 닫습니다. 문서가 수정되었으면 EmEditor가 저장할지 여부를 사용자에게 묻습니다. 탭의 분할 창에 두 문서가 있으면 둘 다 닫힙니다. 마지막 문서이면 창도 닫힙니다. | 사용되지 않습니다. | (BOOL)bSuccess<br> 성공하면 TRUE를, 실패하거나 취소되면 FALSE를 반환합니다. |
| EI\_SAVE\_DOC | 문서가 수정되었고 읽기 전용이 아니면 문서를 저장합니다. 문서가 제목 없음이면 **다른 이름으로 저장** 대화 상자가 표시됩니다. | 사용되지 않습니다. | 사용되지 않습니다. |
| EI\_GET\_CURRENT\_FOLDER | 활성 문서의 폴더를 가져옵니다. 문서가 제목 없음이면 구성의 초기 폴더를 가져오며, 초기 폴더가 없으면 빈 문자열을 가져옵니다. 버전 7.00 이상에서 지원됩니다. | (LPWSTR)szDir<br> 문자열을 받을 버퍼를 지정합니다. 버퍼의 길이는 종료 NULL 문자를 포함하여 MAX\_PATH 문자여야 합니다. | 사용되지 않습니다. |
| EI\_IS\_LARGE\_DOC | 문서가 디스크 기반 모드로 열려 있는지 여부를 가져옵니다. 이 모드에서는 메모리를 적게 사용하기 위해 텍스트를 디스크에 둡니다. 버전 7.00 이상에서 지원됩니다. | 사용되지 않습니다. | (BOOL)bLarge<br> 문서가 디스크 기반 모드로 열려 있으면 TRUE를 반환합니다. 그렇지 않으면 FALSE를 반환합니다. |
| EI\_USE\_INI | 레지스트리 대신 INI 파일을 사용하는지 여부를 가져옵니다. 버전 8.00 이상에서 지원됩니다. | 사용되지 않습니다. | (BOOL)bIni<br> INI 파일을 사용하면 TRUE를, 레지스트리를 사용하면 FALSE를 반환합니다. |
| EI\_GET\_LANGUAGE | 사용자 인터페이스에 현재 선택된 언어를 가져옵니다. 버전 8.00 이상에서 지원됩니다. | (LPWSTR)szFolder<br> 언어 폴더의 전체 경로를 받을 버퍼를 지정합니다. 버퍼의 길이는 종료 NULL 문자를 포함하여 MAX\_PATH 문자여야 합니다. 언어 ID만 필요하면 NULL을 지정하십시오. | (UINT)nLangID<br> 현재 선택된 언어 ID를 반환합니다. |
| EI\_COMBINE\_HISTORY | FALSE를 지정할 때까지 이후의 모든 변경을 실행 취소의 한 항목으로 결합합니다. 첫 번째 변경 전에 TRUE를, 마지막 변경 후에 FALSE를 지정하십시오. 버전 9.00 이상에서 지원됩니다. | (BOOL)bCombine<br> 시작하려면 TRUE, 끝내려면 FALSE. | 사용되지 않습니다. |
| EI\_GET\_BAR\_TEXT\_COLOR | 사용자 지정 모음의 텍스트 색을 가져옵니다. 버전 9.00 이상에서 지원됩니다. | 사용되지 않습니다. | (COLORREF)clrText<br> 텍스트 색의 RGB 값을 반환합니다. |
| EI\_GET\_BAR\_BACK\_COLOR | 사용자 지정 모음의 배경색을 가져옵니다. 버전 9.00 이상에서 지원됩니다. | 사용되지 않습니다. | (COLORREF)clrBack<br> 배경색의 RGB 값을 반환합니다. |
| EI\_GET\_RETURN\_TYPE | 지정한 줄의 개행 유형을 가져옵니다. 지정한 줄이 문서의 마지막 줄이고 개행이 없으면 이전 줄의 개행 유형을 가져옵니다. 버전 9.00 이상에서 지원됩니다. | (UINT\_PTR)yLogicalLine<br> 논리 줄의 인덱스를 지정합니다. | (int)nReturnType<br> RETURN\_METHOD\_BOTH, RETURN\_METHOD\_CR\_ONLY 또는 RETURN\_METHOD\_LF\_ONLY를 반환합니다. 다음 줄로 이어지는 매우 긴 줄이면 3을 반환하고, 줄이 존재하지 않으면 0을 반환합니다. |
| EI\_GET\_ACTIVE\_DOC | 활성 문서의 핸들을 가져옵니다. 버전 10.00 이상에서 지원됩니다. | 사용되지 않습니다. | (HEEDOC)hDoc<br> 문서의 핸들을 반환합니다. |
| EI\_SET\_ACTIVE\_DOC | 문서를 활성화합니다. 버전 10.00 이상에서 지원됩니다. | (HEEDOC)hDoc<br>활성화할 문서의 핸들을 지정합니다. | (BOOL)bSuccess<br> 성공하면 TRUE를, 실패하면 FALSE를 반환합니다. |
| EI\_GET\_SYNC\_SESSION | 문서가 비교 또는 스크롤링 동기화 모드인 경우 문서의 세션 ID를 가져옵니다. 버전 10.00 이상에서 지원됩니다. | 사용되지 않습니다. | (int)nSessionID<br> 문서가 비교 또는 스크롤링 동기화 모드이면 세션 ID를 반환합니다. 문서가 일반 모드이면 0을 반환합니다. |
| EI\_GET\_LOC\_DLL\_INSTANCE | 지역화된 리소스 DLL 인스턴스의 핸들을 가져옵니다. 버전 10.00 이상에서 지원됩니다. | 사용되지 않습니다. | (HINSTANCE)hinstLoc<br> 지역화된 리소스 DLL 인스턴스의 핸들을 반환합니다. |
| EI\_GET\_RES\_DLL\_INSTANCE | 리소스 DLL 인스턴스의 핸들을 가져옵니다. 버전 12.00 이상에서 지원됩니다. | 사용되지 않습니다. | (HINSTANCE)hinstRes<br> 리소스 DLL 인스턴스의 핸들을 반환합니다. |
| EI\_GET\_CMD\_LIST\_SIZE | 지정한 복수 메뉴 명령에 사용할 수 있는 항목의 수를 가져옵니다. 버전 13.00 이상에서 지원됩니다. | 복수 메뉴 명령 ID의 첫 번째 항목. | (int)nCount<br>사용할 수 있는 항목의 수를 반환합니다. |
| EI\_GET\_DISCARD\_UNDO | 바꾸기, 삽입 또는 삭제의 속도를 높이기 위해 EmEditor가 실행 취소 정보를 버리는지 여부를 나타내는 플래그를 가져옵니다. 버전 14.4 이상에서 지원됩니다. | 사용되지 않습니다. | (BOOL)bDiscardUndo<br>플래그를 반환합니다. |
| EI\_SET\_DISCARD\_UNDO | 바꾸기, 삽입 또는 삭제의 속도를 높이기 위해 EmEditor가 실행 취소 정보를 버리는지 여부를 나타내는 플래그를 설정합니다. 버전 14.4 이상에서 지원됩니다. | (BOOL)bDiscardUndo<br>플래그. | 사용되지 않습니다. |
| EI\_GET\_HEADING\_LINES | 머리글(스크롤되지 않는 영역)의 줄 수를 가져옵니다. 버전 14.6 이상에서 지원됩니다. | 사용되지 않습니다. | (int)nHeadingLines |
| EI\_SET\_HEADING\_LINES | 머리글(스크롤되지 않는 영역)의 줄 수를 설정합니다. 버전 14.6 이상에서 지원됩니다. | (int)nHeadingLines<br> 0부터 MAX\_COL\_HEADINGS (8)까지. | 사용되지 않습니다. |
| EI\_GET\_NARROWING\_TOP | 좁히기의 맨 위 줄(0부터 시작하는 논리 줄)을 가져옵니다. -1은 좁히기가 설정되지 않았음을 의미합니다. 버전 14.6 이상에서 지원됩니다. | 사용되지 않습니다. | (int)nNarrowingTop |
| EI\_SET\_NARROWING\_TOP | 좁히기의 맨 위 줄(0부터 시작하는 논리 줄)을 설정합니다. -1을 지정하면 좁히기가 해제됩니다. 빠른 보기 모드에서는 효과가 없습니다. 버전 14.6 이상에서 지원됩니다. | (int)nNarrowingTop | 사용되지 않습니다. |
| EI\_GET\_NARROWING\_BOTTOM | 좁히기의 아래쪽 끝을 가져옵니다. 값은 좁히기의 마지막 줄 다음 줄이며, 0부터 시작하는 논리 줄입니다. -1은 좁히기가 설정되지 않았음을 의미합니다. 버전 14.6 이상에서 지원됩니다. | 사용되지 않습니다. | (int)nNarrowingBottom |
| EI\_SET\_NARROWING\_BOTTOM | 좁히기의 아래쪽 끝을 설정합니다. 값은 좁히기의 마지막 줄 다음 줄이며, 0부터 시작하는 논리 줄입니다. -1을 지정하면 좁히기가 해제됩니다. 빠른 보기 모드에서는 효과가 없습니다. 버전 14.6 이상에서 지원됩니다. | (int)nNarrowingBottom | 사용되지 않습니다. |
| EI\_SET\_HILITE\_FILTER | 마지막으로 사용한 찾기 정보로 필터를 설정합니다. 활성 문서에서만 사용할 수 있습니다. | 사용되지 않습니다. | 사용되지 않습니다. |
| EI\_GET\_CSV | 현재 CSV 모드의 인덱스를 가져옵니다. CSV 모드가 아니면 -1입니다. 버전 15.2 이상에서 지원됩니다. | 사용되지 않습니다. | (int)iCSV |
| EI\_GET\_PRINT\_PAGES | 현재 선택된 프린터의 페이지 수를 가져옵니다. 활성 문서에서만 사용할 수 있습니다. 빠른 보기 모드에서는 지원되지 않습니다. 버전 15.4 이상에서 지원됩니다. | (BOOL)bSelOnly<br>페이지 수를 가져올 때 선택 영역만 계산할지 여부를 지정합니다. | (int)nPages |
| EI\_GET\_COMBINE\_HISTORY | 실행 취소를 위해 다음 변경을 이전 변경과 하나의 기록으로 결합할지 여부를 나타내는 플래그를 가져옵니다. | 사용되지 않습니다. | (BOOL)bCombine |
| EI\_GET\_CELL\_MODE | 선택 모드가 셀 선택 모드인지 여부를 나타내는 플래그를 가져옵니다. 버전 15.8 이상에서 지원됩니다. | 사용되지 않습니다. | (BOOL)bCellMode |
| EI\_SET\_CELL\_MODE | 선택 모드가 셀 선택 모드인지 여부를 나타내는 플래그를 설정합니다. 버전 15.8 이상에서 지원됩니다. | (BOOL)bCellMode | 사용되지 않습니다. |
| EI\_GET\_UNTITLED | 문서가 제목 없음인지 여부를 나타내는 플래그를 가져옵니다. | 사용되지 않습니다. | (BOOL)bUntitled |
| EI\_GET\_DPI | 현재 모니터의 DPI 값을 가져옵니다. | 사용되지 않습니다. | (long)nDPI |
| EI\_GET\_FILTER\_VISIBLE\_LINES\_ABOVE | 필터로 일치한 줄 위에 표시할 줄 수를 가져옵니다. | 사용되지 않습니다. | (long)nLines |
| EI\_SET\_FILTER\_VISIBLE\_LINES\_ABOVE | 필터로 일치한 줄 위에 표시할 줄 수를 설정합니다. 이 값은 다른 문서의 기본값도 되며 설정에 저장됩니다. 화면에 표시되는 줄은 필터를 다시 적용할 때까지 바뀌지 않습니다. | (long)nLines<br> 0부터 MAX\_FILTER\_VISIBLE\_LINES\_ABOVE (20)까지. | 사용되지 않습니다. |
| EI\_GET\_FILTER\_VISIBLE\_LINES\_BELOW | 필터로 일치한 줄 아래에 표시할 줄 수를 가져옵니다. | 사용되지 않습니다. | (long)nLines |
| EI\_SET\_FILTER\_VISIBLE\_LINES\_BELOW | 필터로 일치한 줄 아래에 표시할 줄 수를 설정합니다. 이 값은 다른 문서의 기본값도 되며 설정에 저장됩니다. 화면에 표시되는 줄은 필터를 다시 적용할 때까지 바뀌지 않습니다. | (long)nLines<br> 0부터 MAX\_FILTER\_VISIBLE\_LINES\_BELOW (20)까지. | 사용되지 않습니다. |
| EI\_GET\_DPI\_OPTIONS | 모니터와 관련된 옵션을 가져옵니다. 현재는 DPI\_OPTIONS\_RESIZE\_WHEN\_DPI\_CHANGED만 지원됩니다. DPI\_OPTIONS\_RESIZE\_WHEN\_DPI\_CHANGED가 설정되어 있으면 DPI가 변경될 때 EmEditor가 창 크기를 조정합니다. 버전 16.3 이상에서 지원됩니다. | 사용되지 않습니다. | (long)nFlags |
| EI\_SET\_DPI\_OPTIONS | 모니터와 관련된 옵션을 설정합니다. 현재는 DPI\_OPTIONS\_RESIZE\_WHEN\_DPI\_CHANGED만 지원됩니다. DPI\_OPTIONS\_RESIZE\_WHEN\_DPI\_CHANGED가 설정되어 있으면 DPI가 변경될 때 EmEditor가 창 크기를 조정합니다. 버전 16.3 이상에서 지원됩니다. | (long)nFlags | 사용되지 않습니다. |
| EI\_GET\_REGISTERED\_NAME | EmEditor 소개 대화 상자에 표시되는 등록 이름을 가져옵니다. 제품이 등록되지 않았으면 빈 문자열을 가져옵니다. 버전 17.0 이상에서 지원됩니다. | (LPWSTR)szName<br>문자열을 받을 버퍼를 지정합니다. 버퍼의 길이는 종료 NULL 문자를 포함하여 MAX\_REG\_NAME 문자여야 합니다. | 사용되지 않습니다. |
| EI\_VALIDATE\_CSV | CSV 문서의 유효성을 검사하여 오류를 출력하고, 필요에 따라 구분 기호 위치를 조정합니다. 빠른 보기 모드에서는 줄을 검사하지 않습니다. 버전 17.2 이상에서 지원됩니다. | (int)nFlags<br>VALIDATE\_ADJUST\_COLUMNS, VALIDATE\_QUIET, VALIDATE\_ADJUST\_VISIBLE\_ONLY, VALIDATE\_DETECT\_NL, VALIDATE\_QUIET\_IF\_NO\_ERROR, VALIDATE\_ADJUST\_ENLARGE\_ONLY, VALIDATE\_DETECT\_CSV, VALIDATE\_ASYNC, VALIDATE\_NO\_STATUS\_MSG의 조합을 지정할 수 있습니다. | (int)nResults<br>반환 값은 CSV\_ADJUSTED, CSV\_NL\_EMBEDDED, CSV\_ABORT, CSV\_INVALID\_QUOTES, CSV\_INCONSISTENT\_COLUMNS, CSV\_NOT\_CSV, CSV\_ASYNC\_SUCCESS, CSV\_ASYNC\_RUNNING의 조합입니다. 반환 값 0은 오류가 없었음을 의미합니다. |
| EI\_GET\_CLIENT\_RECT\_NO\_BARS | 스크롤 막대와 미니맵이 차지하는 영역을 제외한 편집기 보기의 좌표를 가져옵니다. 버전 17.2 이상에서 지원됩니다. | (RECT\*)pRect | 성공하면 TRUE를, 실패하면 FALSE를 반환합니다. |
| EI\_REFRESH\_COMMON\_SETTINGS | 공통 설정을 로드하고 EmEditor 창을 새로 고칩니다. | 사용되지 않습니다. | 사용되지 않습니다. |
| EI\_GET\_NEWLINE\_CODE | 문서에서 사용하는 개행 문자 코드를 가져옵니다. | 사용되지 않습니다. | FLAG\_CR\_AND\_LF, FLAG\_CR\_ONLY, FLAG\_LF\_ONLY 또는 FLAG\_NEWLINE\_MIXED를 반환합니다. 빠른 보기 모드에서는 EmEditor가 파일 전체를 읽을 때까지 FLAG\_ABORT를 반환합니다. |
| EI\_GET\_MEMORY\_SIZE | 문서에서 사용하는 메모리 크기를 가져옵니다. 기본값은 **사용자 지정** 대화 상자의 [**고급** 페이지](../../dlg/customize/advanced/index)에 있는 **메모리 크기** 텍스트 상자에서 지정할 수 있습니다. | 사용되지 않습니다. | (long)nBits<br>메모리 크기를 2의 거듭제곱 지수로 반환합니다. 예를 들어 27은 128 MB(2의 27제곱 바이트)를 의미합니다. |
| EI\_SET\_MEMORY\_SIZE | 문서에서 사용하는 메모리 크기를 설정합니다. 기본값은 **사용자 지정** 대화 상자의 [**고급** 페이지](../../dlg/customize/advanced/index)에 있는 **메모리 크기** 텍스트 상자에서 지정할 수 있습니다. | (long)nBits<br>필요한 메모리 크기를 2의 거듭제곱 지수로 지정합니다. 예를 들어 27은 128 MB를 의미합니다. | 새 메모리 크기를 2의 거듭제곱 지수로 반환합니다. 문서가 이미 지정한 크기보다 큰 메모리 크기를 사용하고 있으면 이 값은 지정한 크기보다 커질 수 있습니다. |
| EI\_GET\_BOOKMARK\_COUNT | 문서의 책갈피 수를 가져옵니다. | 사용되지 않습니다. | 문서의 책갈피 수를 반환합니다. |
| EI\_SYNC\_NOW | EmEditor가 지금 동기화하도록 합니다. | (UINT)nFlags<br>SYNC\_FLAG\_SEND, SYNC\_FLAG\_RECEIVE, SYNC\_FLAG\_FORCE, SYNC\_FLAG\_REFRESH\_UI의 조합을 지정할 수 있습니다. | 사용되지 않습니다. |
| EI\_GET\_CHAR\_TYPE | 문자의 유형을 가져옵니다. 버전 19.1 이상에서 지원됩니다. | (LPCWSTR)pch | 문자의 유형을 반환합니다. 다음 유형 중 하나일 수 있습니다:<br>CHAR\_NULL, CHAR\_SPACE, CHAR\_MARK, CHAR\_ALPHANUMERIC, CHAR\_KANA , CHAR\_KANA\_MARK , CHAR\_DB\_SPACE, CHAR\_DB\_MARK, CHAR\_DB\_ALPHANUMERIC, CHAR\_DB\_HIRA, CHAR\_DB\_KATA, CHAR\_DB\_KANJI, CHAR\_DB\_KANA\_MARK, CHAR\_SECOND\_DB, CHAR\_HANGUL, CHAR\_DB\_HANGUL. |
| EI\_FILE\_POS\_TO\_LOGICAL | 파일 위치를 논리 위치로 변환합니다. 버전 20.1 이상에서 지원됩니다. | (FILE\_POS\_INFO\*)pFilePosInfo | 사용되지 않습니다. |
| EI\_LOGICAL\_TO\_FILE\_POS | 논리 위치를 파일 위치로 변환합니다. 버전 20.1 이상에서 지원됩니다. | (FILE\_POS\_INFO\*)pFilePosInfo | 사용되지 않습니다. |
| EI\_CELL\_TO\_LOGICAL | 셀 위치를 논리 위치로 변환합니다. 버전 20.1 이상에서 지원됩니다. | (CELL\_LOGICAL\_INFO\*)pCellLogicalInfo | 사용되지 않습니다. |
| EI\_LOGICAL\_TO\_CELL | 논리 위치를 셀 위치로 변환합니다. 버전 20.1 이상에서 지원됩니다. | (CELL\_LOGICAL\_INFO\*)pCellLogicalInfo | 사용되지 않습니다. |
| EI\_IS\_VERY\_DARK | 시스템에서 어두운 모드가 지원되는지, 지원되는 경우 사용자가 매우 어두운 모드를 선택했는지 확인합니다. 버전 20.5 이상에서 지원됩니다. | 사용되지 않습니다. | 사용자가 매우 어두운 모드를 선택했으면 TRUE, 그렇지 않으면 FALSE, 시스템에서 어두운 모드가 지원되지 않으면 NOT\_SUPPORTED를 반환합니다. |
| EI\_WM\_INITDIALOG | 매우 어두운 모드를 지원하기 위해 대화 상자 프로시저의 WM\_INITDIALOG 메시지 안에서 호출합니다. 버전 20.5 이상에서 지원됩니다. | (HWND)hWnd | 사용되지 않습니다. |
| EI\_WM\_CTLCOLOR | 매우 어두운 모드를 지원하기 위해 대화 상자 프로시저의 WM\_CTLCOLORDLG, WM\_CTLCOLORSTATIC, WM\_CTLCOLOREDIT, WM\_CTLCOLORBTN, WM\_CTLCOLORLISTBOX 메시지 안에서 호출합니다. 버전 20.5 이상에서 지원됩니다. | (WPARAM)wParam<br>WM\_CTLCOLORxxx 메시지의 wParam을 그대로 전달할 수 있습니다. | 매우 어두운 모드가 선택되어 있으면 브러시를 반환합니다. 이 값을 대화 상자 프로시저의 반환 값으로 전달해야 합니다. |
| EI\_WM\_THEMECHANGED | 매우 어두운 모드를 지원하기 위해 대화 상자 프로시저의 WM\_THEMECHANGED 메시지 안에서 호출합니다. 버전 20.5 이상에서 지원됩니다. | (HWND)hWnd | 사용되지 않습니다. |
| EI\_INIT\_LISTVIEW | 매우 어두운 모드를 지원하도록 목록 보기 컨트롤을 초기화합니다. 버전 20.5 이상에서 지원됩니다. | (HWND)hWnd | 사용되지 않습니다. |
| EI\_GET\_VIEW\_FONT | 현재 선택된 편집기 글꼴의 핸들을 가져옵니다. 버전 20.7 이상에서 지원됩니다. | 사용되지 않습니다. | (HFONT)hFont |
| EI\_GET\_HIDE\_QUOTES | CSV 셀 선택 모드에서 따옴표/이스케이프 해제 보기가 사용되는지 여부를 나타내는 플래그를 가져옵니다. 버전 20.7 이상에서 지원됩니다. | 사용되지 않습니다. | (BOOL)bHideQuotes |
| EI\_SET\_HIDE\_QUOTES | 따옴표/이스케이프 해제 보기를 사용할지 여부를 설정합니다. TRUE를 지정하면 셀 선택 모드도 켜지며, 문서가 CSV 모드가 아니면 효과가 없습니다. FALSE를 지정하면 이전 선택 모드로 돌아갑니다. 버전 20.7 이상에서 지원됩니다. | (BOOL)bHideQuotes | 사용되지 않습니다. |
| EI\_ENABLE\_WM\_CHAR | 내부적으로 사용됩니다. 버전 20.8 이상에서 지원됩니다. | 사용되지 않습니다. | 내부적으로 사용됩니다. |
| EI\_GET\_SYNC | 동기화 폴더의 경로를 가져옵니다. 버전 20.9 이상에서 지원됩니다. | (LPWSTR)szDir<br>문자열을 받을 버퍼를 지정합니다. 버퍼의 길이는 종료 NULL 문자를 포함하여 MAX\_PATH 문자여야 합니다. | SYNC\_SETTINGS\_SEND, SYNC\_SETTINGS\_RECEIVE, SYNC\_VIA\_NETWORK\_FOLDER의 조합을 반환합니다. SYNC\_SETTINGS\_SEND는 이 컴퓨터가 동기화 폴더에 참여할 때까지 포함되지 않습니다. 플러그 인 동기화가 사용 가능하지 않거나, 동기화 폴더에 연결할 수 없거나, szDir이 NULL이면 0을 반환합니다. |
| EI\_GET\_SPLIT | 분할 상태를 가져옵니다. 버전 21.4 이상에서 지원됩니다. | 사용되지 않습니다. | 다음 값 중 하나를 반환합니다: SPLIT\_NONE, SPLIT\_HORZ, SPLIT\_VERT, SPLIT\_BOTH, SPLIT\_2\_HORZ 또는 SPLIT\_2\_VERT |
| EI\_GET\_SUM | 선택 영역에 포함된 숫자의 합계와 개수를 가져옵니다. 활성 문서에서만 사용할 수 있습니다. 버전 21.5 이상에서 지원됩니다. | (SUM\_INFO\*)pSumInfo<br>cbSize 멤버는 sizeof(SUM\_INFO)로 설정해야 합니다. | cbSize가 올바르고 활성 보기가 있으면 TRUE를, 그렇지 않으면 FALSE를 반환합니다. 합계를 계산할 수 없으면 다른 멤버는 변경되지 않습니다. |
| EI\_GET\_CONFIG | 선택된 구성 이름을 가져옵니다. 버전 21.8 이상에서 지원됩니다. | 구성 이름을 받을 버퍼에 대한 포인터를 지정합니다. 버퍼의 길이는 종료 NULL 문자를 포함하여 MAX\_CONFIG\_NAME 문자여야 합니다. | 사용되지 않습니다. |
| EI\_SET\_CONFIG | 지정한 구성으로 변경합니다. 버전 21.8 이상에서 지원됩니다. | 구성 이름을 지정합니다. | (BOOL)bSuccess |
| EI\_SAVE\_FILE | 문서를 지정한 이름으로 저장합니다. 그 후 문서의 이름은 이 이름이 됩니다. 복사본을 저장하려면 bReplace = FALSE를 지정하여 [Editor\_DocSaveFileW](../macro/editor_docsavefilew)를 사용하십시오. 버전 21.8 이상에서 지원됩니다. | (LPCWSTR)pszFileName<br> 전체 경로 파일 이름을 지정합니다. NULL이면 **다른 이름으로 저장** 대화 상자가 나타납니다. | (BOOL)bSuccess |
| EI\_INDEX\_TO\_DOC\_REAL | 문서 인덱스를 문서 핸들로 변환합니다. EI\_INDEX\_TO\_DOC과 달리 이 명령은 분할된 창의 개별 문서를 각각 셉니다. 버전 21.8 이상에서 지원됩니다. | 문서의 0부터 시작하는 인덱스를 지정합니다. | (HEEDOC)hDoc<br>문서의 핸들을 반환하며, 해당하는 문서가 없으면 NULL을 반환합니다. |
| EI\_DOC\_TO\_INDEX\_REAL | 문서 핸들을 문서 인덱스로 변환합니다. EI\_DOC\_TO\_INDEX과 달리 이 명령은 분할된 창의 개별 문서를 각각 셉니다. 버전 21.8 이상에서 지원됩니다. | 문서의 핸들을 지정합니다. | (int)nIndex<br>문서의 0부터 시작하는 인덱스를 반환하며, 문서가 이 프레임 창에 없으면 -1을 반환합니다. |
| EI\_GET\_TITLE | EI\_SET\_TITLE로 설정한 제목을 가져옵니다. 설정한 제목이 없으면 빈 문자열을 가져옵니다. EmEditor가 표시하는 제목을 가져오려면 EI\_GET\_FULL\_TITLEW 또는 EI\_GET\_SHORT\_TITLEW를 사용하십시오. 버전 21.8 이상에서 지원됩니다. | (STRING\_BUF\*)pStringBuf<br> 제목을 받을 [STRING\_BUF](../structure/string_buf) 구조체에 대한 포인터를 지정합니다. 0이면 반환 값은 필요한 버퍼 크기입니다. | (size\_t)cch<br>lParam이 0이면 종료 NULL 문자를 포함하여 필요한 버퍼 크기를 문자 단위로 반환합니다. 그 밖의 경우에는 사용되지 않습니다. |
| EI\_SET\_TITLE | 현재 문서의 제목을 설정합니다. 제목에는 개행 문자(\\n)로 구분된 긴 제목과 짧은 제목을 포함할 수 있습니다. 버전 21.8 이상에서 지원됩니다. | (LPCWSTR)pszTitle<br> 새 제목을 지정합니다. 빈 문자열을 지정하면 원래 제목으로 돌아갑니다. NULL은 지정하지 마십시오. | (HRESULT)hr<br>실패하면 음수 값을 반환합니다. |
| EI\_SET\_WEB | 웹 브라우저의 플래그를 설정합니다. 버전 23.0 이상에서 지원됩니다. | (UINT)nFlags<br> FLAG\_OPEN\_WEB, FLAG\_CLOSE\_WEB, FLAG\_FOCUS\_WEB의 조합을 지정합니다. | 사용되지 않습니다. |
| EI\_OPEN\_WEB | 지정한 URL의 웹 사이트를 엽니다. 버전 23.0 이상에서 지원됩니다. | (LPCWSTR)pszURL<br> URL을 지정합니다. | (BOOL)bSuccess<br>성공하면 TRUE를, 실패하면 FALSE를 반환합니다. |
| EI\_GET\_MARKDOWN\_PREVIEW | Markdown 디자인 보기가 설정되어 있는지 여부를 가져옵니다. 버전 24.4 이상에서 지원됩니다. | 사용되지 않습니다. | (BOOL)bMarkdownPreview<br> TRUE이면 Markdown 디자인 보기 |
| EI\_SET\_MARKDOWN\_PREVIEW | Markdown 디자인 보기가 사용되는지 여부를 나타내는 플래그를 설정합니다. 이 명령은 보기를 열거나 닫지 않습니다. 버전 24.4 이상에서 지원됩니다. | (BOOL)bMarkdownPreview<br> TRUE이면 Markdown 디자인 보기 | 사용되지 않습니다. |
| EI\_IS\_CHATAI\_INSTALLED | ChatAI 플러그 인이 설치되어 있는지 여부를 가져옵니다. 버전 25.0 이상에서 지원됩니다. | 0이어야 합니다. | (BOOL)bInstalled<br>ChatAI 플러그 인이 설치되어 있으면 TRUE |
| EI\_RESET\_BOOKMARK | 문서의 지정한 책갈피 또는 열려 있는 모든 문서의 모든 책갈피를 해제합니다. 버전 25.1 이상에서 지원됩니다. | (INT\_PTR)y<br> 책갈피를 해제할 0부터 시작하는 논리 줄을 지정합니다. -1이면 열려 있는 모든 문서의 모든 책갈피를 해제합니다. | 사용되지 않습니다. |
| EI\_BRING\_CUSTOM\_BAR\_TOP | 지정한 사용자 지정 모음을 맨 앞으로 가져옵니다. 버전 25.1 이상에서 지원됩니다. | (HWND)hwndClient<br>클라이언트 창을 지정합니다. | (int)iCustomBar<br>사용자 지정 모음을 찾으면 그 위치이고, 찾지 못하면 -1입니다. |
| EI\_GET\_FAST\_VIEW | 문서가 빠른 보기 모드인지 여부를 가져옵니다(EmEditor Professional 26.3 이상에서만). 버전 26.3 이상에서 지원됩니다. | 사용되지 않습니다. | (BOOL)bFastView<br> 문서가 빠른 보기 모드이면 TRUE. |
| EI\_GET\_FAST\_VIEW\_DIFF\_PATH | 파일에 대한 빠른 보기 모드의 차이 파일 경로를 가져옵니다(EmEditor Professional 26.4 이상에서만). 파일에 대한 차이 파일이 없으면 **차이 저장** 명령이 차이 파일을 저장할 경로를 가져옵니다. 버전 26.4 이상에서 지원됩니다. | (FAST\_VIEW\_DIFF\_PATH\_INFO\*)pInfo<br> [FAST\_VIEW\_DIFF\_PATH\_INFO](../structure/fast_view_diff_path_info) 구조체에 대한 포인터를 지정합니다. | (size\_t)cch<br> 종료 NULL을 제외한 경로의 길이(문자 단위)이고, 실패하면 0입니다. |
| EI\_GET\_TOOLBAR\_ICON\_STYLE | 도구 모음의 아이콘 스타일을 가져옵니다(EmEditor Professional 26.5 이상에서만). | 사용되지 않습니다. | (int)nStyle<br> TOOLBAR\_ICON\_STYLE\_CLASSIC (0) 또는 TOOLBAR\_ICON\_STYLE\_MODERN (1)을 반환합니다. 이전 버전은 0을 반환합니다. |
| EI\_GET\_TOOLBAR\_TEXT\_COLOR | 도구 모음의 텍스트 색을 가져옵니다. 이 색은 모던 스타일 이미지의 색이기도 합니다(EmEditor Professional 26.5 이상에서만). 버전 26.5 이상에서 지원됩니다. | 사용되지 않습니다. | (COLORREF)clrText<br> 텍스트 색의 RGB 값을 반환합니다. |

`iDoc`

대상 문서가 있는 탭의 인덱스를 지정합니다. wParam의 상위 워드에 1부터 시작하는 인덱스를 지정해야 합니다. 탭에 분할 창으로 표시된 두 문서가 있으면 그중 활성 문서가 대상이 됩니다. wParam의 상위 워드에 0을 지정하면 현재 활성 문서가 대상이 됩니다. nCmd에 따라서는 이 매개 변수가 사용되지 않을 수 있으며, 이 경우 wParam의 상위 워드는 0이어야 합니다.

`lParam`

지정한 매개 변수에 따라 다릅니다.

## 반환 값

지정한 매개 변수에 따라 다릅니다.

## 버전

EmEditor Professional 버전 3.00 이상에서 지원됩니다. 단, iDoc 매개 변수는 버전 5.00 이상에서만 지원됩니다.
