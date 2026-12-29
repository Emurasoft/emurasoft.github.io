# EE\_OUTPUT\_PROCESS

프로그램을 실행하고 그 출력을 출력 모음 또는 문서로 리디렉션하거나, 실행 중인 프로그램의 표준 입력에 텍스트를 보냅니다. 이 메시지를 명시적으로 보내거나 [Editor\_OutputProcess](../macro/editor_outputprocess) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_OUTPUT_PROCESS
wParam = 0;
lParam = (LPARAM) (PROCESS_INFO*) pProcessInfo;
```

## 매개 변수

`pProcessInfo`

프로그램, 명령줄, 현재 디렉터리, 플래그 및 코드 페이지를 지정하는 [PROCESS\_INFO](../structure/process_info) 구조체에 대한 포인터입니다. `cbSize` 멤버는 `sizeof(PROCESS_INFO)`로 설정해야 합니다.

`pszCmdLine`의 첫 줄은 명령줄입니다. 첫 줄 이후의 줄은 프로그램의 표준 입력으로 보내집니다.

`nFlags`에는 다음 값의 조합을 지정할 수 있습니다.

| 값 | 의미 |
| --- | --- |
| FLAG\_FOCUS\_OUTPUT | 키보드 포커스를 출력 모음으로 설정합니다. |
| FLAG\_CLEAR\_OUTPUT | 프로그램을 시작하기 전에 출력 모음의 내용을 지웁니다. |
| FLAG\_INCLUDE\_STDERR | 표준 오류 출력을 포함합니다. |
| FLAG\_INSERT\_VIEW | 출력을 출력 모음 대신 문서의 커서 위치에 삽입합니다. |
| FLAG\_KEEP\_DEST\_RETURN\_TYPE | FLAG\_INSERT\_VIEW와 함께 지정하면 출력의 개행을 문서의 개행 유형으로 변환합니다. |
| FLAG\_STDIN | 프로그램을 시작하지 않습니다. 이미 실행 중인 프로그램의 표준 입력에 `pszCmdLine`을 보냅니다. |
| FLAG\_WAIT\_FINISHED | 프로그램이 끝날 때까지 반환하지 않습니다. FLAG\_INSERT\_VIEW도 함께 지정하면 이 플래그는 무시됩니다. |
| FLAG\_CLOSE\_ON\_EXIT | 메시지가 반환될 때 출력 모음을 닫습니다. |
| FLAG\_ADD\_EOF | 표준 입력의 끝에 파일 끝 문자(0x1A)를 추가합니다. |

`nCP`는 프로그램의 입력과 출력의 코드 페이지를 지정합니다. 0은 시스템 ANSI 코드 페이지를 의미합니다.

## 반환 값

프로그램이 시작되었으면 반환 값은 0이 아닌 값입니다. FLAG\_STDIN을 지정한 경우 실행 중인 프로그램에 텍스트를 보냈으면 반환 값은 0이 아닌 값입니다. 그렇지 않으면 반환 값은 0입니다. FLAG\_STDIN을 지정하지 않았는데 이전에 시작한 프로그램이 아직 실행 중이면, EmEditor는 먼저 그 프로그램을 종료합니다. 확인 메시지를 표시하도록 설정되어 있으면 종료하기 전에 사용자에게 묻고, 사용자가 취소하면 반환 값은 0입니다.
