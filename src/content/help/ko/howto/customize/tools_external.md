# 외부 도구 예시

아래 예시에서 **아이콘 파일**은 [**외부 도구 속성** 대화 상자](../../dlg/tools/properties/index)에서 **사용자 지정 아이콘**을 선택한 다음 **이 파일의 샘플 아이콘**에 지정하는 파일입니다.

- **Microsoft Edge** 열기

**명령**: C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe

**인수**: "$(Path)"

**초기 폴더**: $(Dir)

**아이콘 파일**: C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe

**파일 저장**을 선택합니다.

- **탐색기** 열기

**명령**: %WinDir%\\explorer.exe

**인수**: $(Dir)

**초기 폴더**: $(Dir)

**아이콘 파일**: %WinDir%\\explorer.exe

- **명령 프롬프트** 열기

**명령**: %WinDir%\\system32\\cmd.exe

**인수**: $(Dir)

**초기 폴더**: $(Dir)

**아이콘 파일**: %WinDir%\\system32\\cmd.exe

- **Visual C++**로 컴파일

**명령**: %WinDir%\\system32\\cmd.exe

**인수**: /k "C:\\Program Files\\Microsoft Visual Studio\\2022\\Community\\VC\\Auxiliary\\Build\\vcvars64.bat"&&cl $(Path)

**초기 폴더**: $(Dir)

**아이콘 파일**: C:\\Program Files\\Microsoft Visual Studio\\2022\\Community\\Common7\\IDE\\devenv.exe

**파일 저장**을 선택합니다.

- 연결된 프로그램 실행

**명령**: $(Path)

**인수**:

**초기 폴더**: $(Dir)

**아이콘 파일**:

**파일 저장**을 선택합니다.

- 커서 위치의 단어나 선택한 텍스트를 **Google**에서 검색

**명령**: https://www.google.com/search?q=$(CurText)

**인수**:

**초기 폴더**:

**아이콘 파일**:

**명령**, **인수**, **초기 폴더**에서는 다음과 같은 미리 정의된 인수를 사용할 수 있습니다.

$(Path) 파일의 전체 경로 이름입니다.

$(Dir) 파일의 폴더 이름입니다.

$(Filename) 확장명을 제외한 파일 이름입니다.

$(Ext) 파일 확장명입니다.

$(CurLine) 커서의 논리 줄 번호입니다.

$(CurText) 텍스트가 선택된 경우 선택한 텍스트, 선택되지 않은 경우 커서 위치의 단어입니다.

%WinDir% 같은 환경 변수도 지정할 수 있습니다.
