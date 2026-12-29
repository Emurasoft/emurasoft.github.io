# 플러그 인에 대해 자주 묻는 질문

개발자가 자주 묻는 질문에 대한 짧은 답변과 자세한 내용의 링크입니다. {{win}}

## 시작하기 전에

### 어떤 프로그래밍 언어를 사용할 수 있나요?

C++가 가장 좋습니다. 헤더 파일, 프레임워크, 모든 예시가 C++용이기 때문입니다. C로 작성한 DLL처럼 함수를 내보내는 64비트 DLL을 만들 수 있다면 다른 언어도 사용할 수 있습니다. [프레임워크 없이 플러그 인 만들기 (튜토리얼)](tutorial/no_framework)에 Rust로 작성한 예시가 있습니다.

C# 등으로 만든 일반적인 .NET 클래스 라이브러리는 이러한 함수를 내보내지 않으므로 작동하지 않습니다. C#, Python 또는 다른 언어를 사용하고 싶다면 텍스트를 읽고 쓰는 프로그램을 작성하고, 그 프로그램을 [외부 도구](../howto/customize/tools_external)로 실행하거나 매크로 또는 [작은 플러그 인](tutorial/external_program)에서 실행하십시오.

### 어떤 에디션의 EmEditor가 플러그 인을 로드하나요?

Windows용 EmEditor Professional입니다. EmEditor Free와 EmEditor for Mac은 직접 만든 플러그 인을 로드하지 않습니다. 이러한 EmEditor에서도 작동해야 하는 기능은 [매크로](plugin_or_macro)로 작성하십시오.

### 플러그 인을 무료로 배포하거나 판매해도 되나요?

예. [플러그 인 라이브러리](https://github.com/Emurasoft/emeditor-plugin-library)와 [샘플](samples)의 라이선스는 MIT 라이선스입니다. 저작권 표시와 라이선스 본문을 그대로 포함하면 상업적으로도 사용할 수 있습니다. [플러그 인 공유 (튜토리얼)](tutorial/share)을 참조하십시오.

### EmEditor의 새 버전이 나올 때마다 플러그 인을 다시 빌드해야 하나요?

아니요. 새 버전에는 함수가 추가될 뿐이고 기존 함수는 그대로 유지됩니다. 새 함수를 사용하려는 경우에만 현재의 `plugin.h`를 받아서 플러그 인을 다시 빌드하십시오. 32비트 플러그 인은 예외이며, x64용으로 다시 빌드해야 합니다. [이전 플러그 인 업데이트 (튜토리얼)](tutorial/update_plugin)을 참조하십시오.

## 플러그 인으로 할 수 있는 일

### 플러그 인 하나에 여러 명령을 넣을 수 있나요?

예. 하지만 EmEditor는 메뉴 항목을 하나만 표시합니다. [플러그 인 하나에 여러 명령 넣기 (튜토리얼)](tutorial/several_commands)을 참조하십시오.

### 플러그 인으로 일부 단어의 색을 바꿀 수 있나요?

텍스트의 특정 위치에 색을 지정하는 함수는 없습니다. 플러그 인은 [`Editor_RunMacro`](macro/editor_runmacro)로 매크로를 실행하여 구성의 강조 표시할 단어를 변경할 수 있습니다. [색과 강조 표시할 단어 변경 (튜토리얼)](../macro/tutorial/tutorial_highlight)을 참조하십시오. 무언가의 위치를 사용자에게 보여 주려면 [책갈피](tutorial/mark_text)나 [사용자 지정 모음](tutorial/custom_bar)의 목록을 사용할 수도 있습니다.

### 플러그 인에서 활성 문서가 아닌 문서를 다룰 수 있나요?

읽을 수는 있습니다. [`Editor_GetLineW`](macro/editor_getlinew)의 경우 [GET\_LINE\_INFO](structure/get_line_info)에 문서를 지정하십시오. [`Editor_DocInfoEx`](macro/editor_docinfoex)는 경로, 인코딩 및 기타 정보를 반환합니다. 텍스트를 변경하려면 먼저 `EI_SET_ACTIVE_DOC`로 문서를 활성화하십시오. [문서와 파일 다루기 (튜토리얼)](tutorial/documents)을 참조하십시오.

### 다른 프로그램에서 EmEditor로 플러그 인 인터페이스의 메시지를 보낼 수 있나요?

숫자만 전달하는 메시지라면 보낼 수 있습니다. 문자열이나 구조체는 메모리의 주소로 전달되며, 이 주소는 그것을 만든 프로세스에서만 유효합니다. 다른 프로그램의 주소를 보내면 EmEditor가 비정상적으로 종료될 수 있습니다. 다른 프로그램에서 [매크로](../macro/tutorial/tutorial_commandline)를 지정하여 EmEditor를 시작하거나, 그 프로그램과 통신하는 플러그 인을 작성하십시오.

### EmEditor의 창 없이 플러그 인을 실행할 수 있나요?

아니요. EmEditor는 시작할 때 플러그 인을 로드하며, 모든 함수에는 창의 핸들이 필요합니다.

## 개발하는 동안

### Visual Studio가 DLL을 쓸 수 없는 이유는 무엇인가요?

EmEditor가 파일을 사용하고 있기 때문입니다. 빌드하기 전에 EmEditor를 닫으십시오. [빌드 및 디버그 (튜토리얼)](tutorial/build_debug)을 참조하십시오.

### 함수가 0이나 오류를 반환하는 이유는 무엇인가요?

가장 흔한 이유는 구조체의 `cbSize`를 설정하지 않은 경우, 문서가 읽기 전용인 경우, 빠른 보기 모드이거나 CSV 모드가 아니어서 함수를 사용할 수 없는 경우입니다. [플러그 인이 작동하지 않으면 (튜토리얼)](tutorial/troubleshoot)과 [오류 코드](const/error)를 참조하십시오.

### 첫 번째 줄이 플러그 인에서는 0이고 매크로에서는 1인 이유는 무엇인가요?

플러그 인 인터페이스는 배열이 0부터 시작하는 C++용으로 만들어졌기 때문입니다. 사용자에게 줄 번호를 표시할 때는 1을 더하십시오. [텍스트의 위치 (튜토리얼)](tutorial/positions)을 참조하십시오.

### 플러그 인 때문에 EmEditor가 느려지는지 어떻게 알 수 있나요?

`QueryPerformanceCounter`로 `OnEvents`에서 걸리는 시간을 측정하고, 그 결과를 문서가 아니라 디버깅에 사용하는 파일이나 창에 쓰십시오. 이 함수의 실행 시간은 보통 키를 한 번 누를 때마다 1밀리초 미만이어야 합니다. 다른 작업은 [`EVENT_IDLE`](tutorial/events), [타이머](tutorial/timer) 또는 [스레드](tutorial/thread)로 옮기십시오.

### 실제로 작동하는 코드는 어디에서 볼 수 있나요?

대부분의 [인라인 함수](macro/index) 페이지에는 EmEditor에서 실행해 본 예시가 있습니다. [메시지](message/index)와 [구조체](structure/index) 페이지에는 해당 함수의 링크가 있습니다. [튜토리얼](tutorial/index)에서는 플러그 인 전체를 보여 주며, [샘플](samples)은 완전한 프로젝트입니다.

## 참조

- [플러그 인 튜토리얼](tutorial/index)
- [플러그 인과 매크로 비교](plugin_or_macro)
- [플러그 인이 작동하지 않으면 (튜토리얼)](tutorial/troubleshoot)
- [플러그 인 참조의 용어](terms)
- [플러그 인에서 오류가 발생하면 (튜토리얼)](tutorial/crash)
- [AI로 플러그 인 작성 (튜토리얼)](tutorial/with_ai)
