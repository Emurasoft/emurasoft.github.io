# 플러그 인과 매크로 비교

EmEditor의 기능은 매크로와 플러그 인으로 확장할 수 있습니다. 대부분의 작업은 매크로로 충분합니다. {{win}}

| | 매크로 | 플러그 인 |
| --- | --- | --- |
| 언어 | JavaScript, VBScript 등 | C++ |
| 필요한 것 | EmEditor만 있으면 됨 | Visual Studio |
| EmEditor Free | 매크로를 기록하고 실행할 수 있음 | 플러그 인을 로드하지 않음 |
| 변경 및 테스트 | 매크로를 편집하고 실행 | DLL을 빌드하고 EmEditor를 다시 시작 |
| 속도 | 대부분의 작업에 충분함 | 문자나 줄을 하나씩 처리해야 할 때 더 빠름 |
| 자체 창 | 메시지, [입력 상자](../macro/tutorial/tutorial_input), [메뉴](../macro/tutorial/tutorial_menu)만 가능 | 모든 Windows 컨트롤, 모음 및 도구 모음 |
| 이벤트 | 파일 열기와 같은 [이벤트](../macro/tutorial/tutorial_events)가 발생할 때 실행 가능 | 입력과 커서 이동을 포함한 모든 [이벤트](event/index) |
| 공유 | 누구나 읽고 변경할 수 있는 텍스트 파일 | DLL 파일 |
| EmEditor for Mac | 대부분의 매크로가 작동함 | 직접 만든 플러그 인은 작동하지 않음 |

## 매크로가 알맞은 경우

- 작업이 일련의 명령, 검색 또는 텍스트 변경인 경우
- 자주 변경하려는 경우
- EmEditor for Mac도 사용하는 경우

## 플러그 인이 알맞은 경우

- 입력에 즉시 반응해야 하는 경우
- Windows 컨트롤이 있는 창이 필요한 경우
- C++ 라이브러리나 Windows 함수를 사용하는 경우
- 매우 큰 파일을 문자 단위로 처리하는 경우

두 가지를 함께 사용할 수도 있습니다. 매크로에서는 [`ExecutePlugin`](../macro/editor/editor_executeplugin)으로 플러그 인을 실행할 수 있고, 플러그 인에서는 [`Editor_RunMacro`](macro/editor_runmacro)로 매크로를 실행할 수 있습니다.

## 참조

- [첫 번째 플러그 인 (튜토리얼)](tutorial/first_plugin)
- [매크로 참조](../macro/index)
- [매크로에서 플러그 인으로 (튜토리얼)](tutorial/from_macro)
- [샘플 플러그 인](samples)
- [플러그 인에 대해 자주 묻는 질문](faq)
- [AI로 플러그 인 작성 (튜토리얼)](tutorial/with_ai)
