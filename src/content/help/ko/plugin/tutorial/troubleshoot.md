# 플러그 인이 작동하지 않으면 (튜토리얼)

플러그 인을 만들 때 가장 자주 발생하는 문제입니다. {{win}}

## Visual Studio의 오류

| 메시지 | 해결 방법 |
| --- | --- |
| `SNDMSG`: 식별자를 찾을 수 없습니다. | `etlframe.h` 앞에 `#include <windowsx.h>`를 추가합니다. |
| `VERIFY`: 식별자를 찾을 수 없습니다. | `etlframe.h` 앞에서 `VERIFY`를 정의합니다. |
| `ETL_FRAME_CLASS_NAME`: `etlframe.h`의 오류 | `etlframe.h` 앞에서 `ETL_FRAME_CLASS_NAME`을 클래스의 이름으로 정의합니다. |
| 확인할 수 없는 외부 기호 `__imp_PathIsRelativeW` | `#pragma comment( lib, "shlwapi.lib" )`를 추가합니다. |
| 확인할 수 없는 외부 기호 `_ETLCreateFrame` | `.cpp` 파일 하나에 `_ETL_IMPLEMENT`를 씁니다. |
| `DllMain`이 이미 정의되어 있습니다. | 프로젝트 템플릿의 `dllmain.cpp`를 삭제합니다. |
| `etlframe.h`의 기호가 이미 정의되어 있습니다. | 헤더가 여러 `.cpp` 파일에 포함되어 있습니다. 하나를 제외한 모든 파일에서 `#include "etlframe.h"` 앞에 `#define EE_EXTERN_ONLY`를 씁니다. |
| LNK1104: `MyPlugin.dll` 파일을 열 수 없습니다. | EmEditor가 파일을 사용하고 있습니다. EmEditor를 닫습니다. |

## 플러그 인이 EmEditor에 나타나지 않으면

- EmEditor Free는 플러그 인을 로드하지 않습니다. EmEditor Professional이 활성화되어 있는지 확인하십시오.
- DLL은 64비트여야 합니다. 플랫폼이 **x64**인지 확인하십시오.
- 함수를 내보내야 합니다. 빌드하는 구성의 **모듈 정의 파일**에 `exports.def`가 지정되어 있는지 확인하십시오.
- `OnEvents`나 내보내기 파일을 변경했으면 [내보낼 함수](../exports/index)가 모두 남아 있는지 확인하십시오.
- 다른 컴퓨터에서는 /MD로 빌드한 DLL에 Visual C++ 재배포 가능 패키지가 필요합니다.

## 플러그 인이 아무 일도 하지 않으면

- `OnCommand`가 호출되는지 확인하십시오. 중단점을 설정하거나 출력 모음에 씁니다.
- 함수는 실패하면 0 또는 음수를 반환합니다. 반환 값을 확인하십시오. 오류 코드의 목록은 [오류 코드](../const/error) 페이지에 있습니다.
- 문서가 읽기 전용이면 텍스트를 변경할 수 없습니다.
- 많은 구조체에는 `cbSize` 멤버가 있습니다. 이 멤버를 설정하지 않으면 메시지가 무시됩니다.
- 줄과 열은 플러그 인에서는 0부터 시작하지만 매크로에서는 1부터 시작합니다.

## 릴리스 버전에서 설정이 저장되지 않으면

[설정 저장 (튜토리얼)](settings)을 참조하십시오.

## EmEditor가 종료되거나 응답하지 않으면

- `OnEvents`에서 메시지 상자를 표시하는 함수를 호출하지 마십시오.
- 구조체의 모든 멤버를 설정하십시오. 구조체를 정의할 때 `= { 0 }`을 씁니다.
- 함수의 페이지에서 허용하지 않는 한 문자열에 빈 포인터(NULL)를 사용하지 마십시오. [`Editor_EditTemp`](../macro/editor_edittemp)에서 아이콘이 없으면 `L""`를 사용하십시오.
- `EVENT_CLOSE_FRAME`이 발생하면 스레드와 타이머를 중지하십시오.
- 플러그 인이 원인인지 확인하려면 **플러그 인 사용자 지정**에서 플러그 인을 끄십시오.

## 참조

- [빌드 및 디버그 (튜토리얼)](build_debug)
- [첫 번째 플러그 인 (튜토리얼)](first_plugin)
- [안정적인 플러그 인 만들기 (튜토리얼)](reliable)
- [플러그 인 자동 테스트 (튜토리얼)](auto_test)
- [플러그 인에 대해 자주 묻는 질문](../faq)
