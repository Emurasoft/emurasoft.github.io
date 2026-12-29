# Editor\_OutputProcess

프로그램을 실행하고 그 출력을 출력 모음이나 문서로 리디렉션하거나, 실행 중인 프로그램의 표준 입력에 텍스트를 보냅니다. 이 인라인 함수를 사용하거나 [PROCESS\_INFO](../structure/process_info) 구조체와 함께 [EE\_OUTPUT\_PROCESS](../message/ee_output_process) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
BOOL Editor_OutputProcess( HWND hwnd, LPCWSTR pszAppName, LPCWSTR pszCmdLine, LPCWSTR pszDir, UINT nFlags, UINT nCP );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pszAppName`

실행할 프로그램을 지정합니다. 이 매개 변수는 NULL일 수 있습니다.

`pszCmdLine`

명령줄을 지정합니다. 첫 번째 줄 이후의 줄은 프로그램의 표준 입력으로 보내집니다. FLAG\_STDIN을 지정한 경우에는 실행 중인 프로그램의 표준 입력에 보낼 텍스트를 지정합니다.

`pszDir`

프로그램의 현재 디렉터리를 지정합니다. 이 매개 변수는 NULL일 수 있습니다.

`nFlags`

다음 값의 조합을 지정합니다.

| 값 | 의미 |
| --- | --- |
| FLAG\_FOCUS\_OUTPUT | 키보드 포커스를 출력 모음으로 설정합니다. |
| FLAG\_CLEAR\_OUTPUT | 프로그램이 시작되기 전에 출력 모음의 내용을 지웁니다. |
| FLAG\_INCLUDE\_STDERR | 표준 오류 출력을 포함합니다. |
| FLAG\_INSERT\_VIEW | 출력을 출력 모음 대신 문서의 커서 위치에 삽입합니다. |
| FLAG\_KEEP\_DEST\_RETURN\_TYPE | FLAG\_INSERT\_VIEW와 함께 지정하면 출력의 개행을 문서의 개행 유형으로 변환합니다. |
| FLAG\_STDIN | 프로그램을 시작하지 않습니다. 이미 실행 중인 프로그램의 표준 입력에 `pszCmdLine`을 보냅니다. |
| FLAG\_WAIT\_FINISHED | 프로그램이 끝날 때까지 반환하지 않습니다. FLAG\_INSERT\_VIEW도 함께 지정하면 이 플래그는 무시됩니다. |
| FLAG\_CLOSE\_ON\_EXIT | 함수가 반환될 때 출력 모음을 닫습니다. |
| FLAG\_ADD\_EOF | 표준 입력의 끝에 파일 끝 문자(0x1A)를 추가합니다. |

`nCP`

프로그램의 입력과 출력의 코드 페이지를 지정합니다. 0은 시스템 ANSI 코드 페이지를 의미합니다.

## 반환 값

프로그램이 시작되면 반환 값은 0이 아닌 값입니다. FLAG\_STDIN을 지정한 경우에는 텍스트가 실행 중인 프로그램에 보내지면 반환 값은 0이 아닌 값입니다. 그렇지 않으면 반환 값은 0입니다. 이전에 시작한 프로그램이 아직 실행 중이고 FLAG\_STDIN을 지정하지 않은 경우, EmEditor는 확인 메시지가 사용하도록 설정되어 있으면 사용자에게 물어본 후 먼저 그 프로그램을 종료합니다. 사용자가 취소하면 반환 값은 0입니다.

## 예시

다음 예시는 명령을 실행하고 그 출력을 출력 모음에 표시합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_OutputString( hwndView, NULL, FLAG_OPEN_OUTPUT | FLAG_CLEAR_OUTPUT );
	Editor_OutputProcess( hwndView, NULL, L"cmd.exe /c ver", NULL, FLAG_WAIT_FINISHED | FLAG_INCLUDE_STDERR, GetOEMCP() );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.
