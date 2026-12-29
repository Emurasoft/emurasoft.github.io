# Editor\_OutputString

출력 모음에 문자열을 추가합니다. 이 인라인 함수를 사용하거나 [EE\_OUTPUT\_STRING](../message/ee_output_string) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
BOOL Editor_OutputString( HWND hwnd, LPCWSTR pszString, UINT flags );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pszString`

추가할 문자열을 지정합니다. 출력 모음을 열거나 닫거나 지우기만 하려는 경우 이 매개 변수는 NULL일 수 있습니다.

`flags`

다음 값의 조합을 지정합니다.

| 값 | 의미 |
| --- | --- |
| FLAG\_OPEN\_OUTPUT | 출력 모음을 엽니다. |
| FLAG\_CLOSE\_OUTPUT | 출력 모음을 닫습니다. |
| FLAG\_FOCUS\_OUTPUT | 키보드 포커스를 출력 모음으로 설정합니다. |
| FLAG\_CLEAR\_OUTPUT | 출력 모음을 지웁니다. |
| FLAG\_GREP\_OUTPUT | 출력 모음의 내용을 파일에서 찾기 결과로 취급하여, 줄을 두 번 클릭하면 해당 파일과 줄로 이동하게 합니다. 출력 모음을 아직 연 적이 없으면 줄 바꿈도 하지 않습니다. 이 설정은 출력 모음을 지우면 초기화됩니다. |

## 반환 값

메시지가 성공하면 반환 값은 0이 아닌 값입니다. 메시지가 실패하면 반환 값은 0입니다.

## 예시

다음 예시는 출력 모음에 한 줄을 쓰고 출력 모음을 엽니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[80];
	swprintf_s( sz, L"Lines: %Iu\r\n", Editor_GetLines( hwndView, POS_LOGICAL_W ) );
	Editor_OutputString( hwndView, sz, FLAG_OPEN_OUTPUT );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

EmEditor 버전 7.00 이상에서 지원됩니다.
