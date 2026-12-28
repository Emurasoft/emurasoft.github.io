# 외부 도구를 사용하려면

외부 도구는 웹 브라우저나 컴파일러처럼 EmEditor에서 시작하는 다른 프로그램입니다. EmEditor는 현재 파일의 이름이나 선택한 텍스트를 이 프로그램에 전달할 수 있습니다.

1. **도구** 메뉴에서 **외부 도구**를 선택하고 [**도구 사용자 지정**](../../cmd/tools/customize_tools)을 선택합니다.
2. **새로 만들기**를 클릭합니다.
3. **제목**에 이름을 입력합니다.
4. **명령**에 프로그램을 지정합니다. 파일을 선택하려면 **...** 버튼을 클릭합니다.
5. **인수**에 프로그램에 전달할 내용을 지정합니다. 파일의 경로와 같은 항목을 삽입하려면 **\>** 버튼을 클릭합니다.
6. 프로그램이 파일을 읽는 경우 EmEditor가 먼저 변경 내용을 저장하도록 **파일 저장**을 선택합니다.
7. 프로그램의 출력을 EmEditor에서 보려면 **출력 모음 사용**을 선택합니다.
8. **확인**을 클릭합니다.

도구를 실행하려면 **도구** 메뉴의 **외부 도구**에서 도구의 이름을 선택합니다. 도구를 버튼으로 표시하려면 **보기** 메뉴에서 **도구 모음**을 선택하고 [**도구**](../../cmd/view/show_tools_bar)를 선택합니다.

출력 모음을 사용하는 도구가 끝나지 않으면 **Ctrl+Break**를 누릅니다. {{win}}

## 예시

이 예시는 Windows용입니다. Mac에서는 [Mac의 파일, 폴더 및 권한](../mac/mac_files_permissions)을 참조하십시오.

| 도구 | **명령** | **인수** | **파일 저장** |
| --- | --- | --- | --- |
| Microsoft Edge | `C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe` | `"$(Path)"` | 선택 |
| 파일의 폴더에서 명령 프롬프트 열기 | `%WinDir%\system32\cmd.exe` | `/k cd /d "$(Dir)"` | |
| Python | `py.exe` | `"$(Path)"` | 선택 |
| Visual C++ | `%WinDir%\system32\cmd.exe` | `/k ""C:\Program Files\Microsoft Visual Studio\2022\Community\VC\Auxiliary\Build\vcvars64.bat" && cl "$(Path)""` | 선택 |
| Windows에서 파일에 연결된 프로그램 | `$(Path)` | | 선택 |
| 선택한 텍스트를 Google에서 검색 | `https://www.google.com/search?q=$(CurText)` | | |

파일의 폴더에서 프로그램을 실행하려면 **초기 폴더**에 `$(Dir)`를 입력합니다.

Python의 경우 결과를 EmEditor에서 보려면 **출력 모음 사용**도 선택합니다.

## 사용할 수 있는 인수 {#arguments}

| 인수 | 의미 |
| --- | --- |
| `$(Path)` | 파일의 경로 |
| `$(Dir)` | 파일의 폴더 |
| `$(Filename)` | 확장명을 제외한 파일 이름 |
| `$(FilenameEx)` | 확장명을 포함한 파일 이름 |
| `$(Ext)` | 확장명 |
| `$(SelText)` | 선택한 텍스트 |
| `$(CurText)` | 선택한 텍스트, 텍스트를 선택하지 않은 경우 커서 위치의 단어 |
| `$(SelOrDoc)` | 선택한 텍스트, 텍스트를 선택하지 않은 경우 문서 전체 |
| `$(WordText)` | 커서 위치의 단어 |
| `$(LineText)` | 커서 위치의 줄 |
| `$(DocText)` | 문서 전체 |
| `$(CurLine)`, `$(CurCol)` | 커서의 줄 번호와 열 번호 |
| `$(Lines)` | 줄 수 |
| `$(FirstLine)` | 문서의 첫 번째 줄 |
| `$(ActiveString)` | 커서 위치에 링크나 색으로 표시된 문자열 |
| `$(CsvColumns)` | CSV 열 수 |
| `$(TabSize)`, `$(IndentSize)` | 탭 크기와 들여쓰기 크기 |
| `$(Clipboard)` | 클립보드의 텍스트 |
| `$(AppDir)`, `$(AppDrive)` | EmEditor의 폴더와 드라이브 |
| `$(AppVersion)` | EmEditor의 버전 |

`%WinDir%`와 같은 환경 변수도 사용할 수 있습니다.

## 참조

- [**외부 도구 속성** 대화 상자](../../dlg/tools/properties/index)
- [다른 파일의 줄로 이동하려면](../edit/edit_tagjump)
- [웹에서 단어를 검색하려면](../search/search_web)
