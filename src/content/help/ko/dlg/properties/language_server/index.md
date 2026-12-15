# 언어 서버 페이지

**언어 서버** 페이지에서는 언어 서버 관련 속성을 설정할 수 있습니다.

### 언어 서버 프로토콜 활성 체크 박스

언어 서버 프로토콜을 사용하면 다음 기능이 켜집니다.

- **호버 도구 설명 표시** 체크 박스를 선택하면 호버 도구 설명을 표시합니다.
- **검색** 메뉴의 **기호 검색**을 사용할 수 있습니다.
- **구문 검사**의 **문서 종류**로 **언어 서버 프로토콜**을 선택할 수 있습니다.

### 문서 유형 드롭다운 목록 상자

사용할 언어 서버를 지정합니다. HTML, CSS, JavaScript, Perl 서버는 EmEditor와 함께 설치되므로 바로 사용할 수 있습니다. 다른 언어 서버는 설치하는 데 추가 단계가 필요합니다. 언어 서버 설치에 관한 내용은 아래의 "언어 서버 설치" 섹션을 참조하십시오.

### 호버 도구 설명 표시 체크 박스

호버 도구 설명을 표시합니다.

### 완성 목록 표시 체크 박스

완성 목록을 표시합니다.

### 초기화 버튼

기본 설정으로 초기화합니다. [**초기화** 대화 상자](../reset/index)가 표시되어 다른 구성에서 복사할 수 있습니다.

## 언어 서버 설치

### C/C++

[clangd](https://clangd.llvm.org/installation)를 설치하고 [프로젝트 설정](https://clangd.llvm.org/installation#project-setup) 안내에 따라 `compile_commands.json` 파일을 생성합니다. 명령 프롬프트를 열고 `clangd --version`을 실행하여 설치를 확인합니다. clangd는 CMake 및 Bazel 기반 프로젝트만 지원합니다.

### Python

pip를 사용하여 [Python LSP Server](https://github.com/python-lsp/python-lsp-server)를 설치합니다. 명령 프롬프트에서 `python -m pylsp --help`를 실행하여 설치를 확인합니다.

### HTML, CSS, JavaScript, JSON 및 Perl

이 서버들은 EmEditor에 기본 제공됩니다. 다음 목록은 각 소스 저장소 링크입니다.

- HTML, CSS, JSON: [VSCode extensions](https://github.com/microsoft/vscode)
- JavaScript: [TypeScript Language Server](https://github.com/typescript-language-server/typescript-language-server)
- Perl: [Perl Navigator Language Server](https://github.com/bscan/PerlNavigator)
