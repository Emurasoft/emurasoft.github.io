# PROCESS\_INFO

[Editor\_OutputProcess](../macro/editor_outputprocess) 인라인 함수( [EE\_OUTPUT\_PROCESS](../message/ee_output_process) 메시지)에서 사용됩니다.

```cpp
typedef struct _PROCESS_INFO {
	size_t cbSize;
	LPCWSTR pszAppName;
	LPCWSTR pszCmdLine;
	LPCWSTR pszDir;
	UINT nFlags;
	UINT nCP;
} PROCESS_INFO;
```

## 필드

`cbSize`

sizeof( PROCESS\_INFO )여야 합니다.

`pszAppName`

실행할 프로그램을 지정합니다. 이 필드는 NULL일 수 있습니다.

`pszCmdLine`

명령줄을 지정합니다. 첫 줄 이후의 줄은 프로그램의 표준 입력으로 보내집니다. FLAG\_STDIN을 지정한 경우에는 실행 중인 프로그램의 표준 입력에 보낼 텍스트를 지정합니다.

`pszDir`

프로그램의 현재 디렉터리를 지정합니다. 이 필드는 NULL일 수 있습니다.

`nFlags`

다음 값의 조합을 지정합니다.

| 값 | 의미 |
| --- | --- |
| FLAG\_FOCUS\_OUTPUT | 키보드 포커스를 출력 모음으로 설정합니다. |
| FLAG\_CLEAR\_OUTPUT | 프로그램을 시작하기 전에 출력 모음의 내용을 지웁니다. |
| FLAG\_INCLUDE\_STDERR | 표준 오류 출력을 포함합니다. |
| FLAG\_INSERT\_VIEW | 출력을 출력 모음 대신 문서의 커서 위치에 삽입합니다. |
| FLAG\_KEEP\_DEST\_RETURN\_TYPE | FLAG\_INSERT\_VIEW와 함께 지정하면 출력의 줄 바꿈을 문서의 줄 바꿈 유형으로 변환합니다. |
| FLAG\_STDIN | 프로그램을 시작하지 않습니다. 이미 실행 중인 프로그램의 표준 입력에 `pszCmdLine`을 보냅니다. |
| FLAG\_WAIT\_FINISHED | 프로그램이 끝날 때까지 반환하지 않습니다. FLAG\_INSERT\_VIEW도 함께 지정하면 이 플래그는 무시됩니다. |
| FLAG\_CLOSE\_ON\_EXIT | 메시지가 반환될 때 출력 모음을 닫습니다. |
| FLAG\_ADD\_EOF | 표준 입력의 끝에 파일 끝 문자(0x1A)를 추가합니다. |

`nCP`

프로그램의 입력과 출력의 코드 페이지를 지정합니다. 0은 시스템 ANSI 코드 페이지를 의미합니다.
