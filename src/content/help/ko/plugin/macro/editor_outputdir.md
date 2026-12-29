# Editor\_OutputDir

출력 모음의 현재 디렉터리를 설정합니다. 이 인라인 함수를 사용하거나 [EE\_OUTPUT\_DIR](../message/ee_output_dir) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
BOOL Editor_OutputDir( HWND hwnd, LPCWSTR pszCurrDir );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pszCurrDir`

현재 디렉터리를 지정합니다. 텍스트에 현재 디렉터리에서만 이동할 수 있는 상대 경로가 포함된 경우 이 정보가 필요합니다.

## 반환 값

반환 값은 사용되지 않습니다.

## 예시

다음 예시는 컴파일러의 메시지를 출력 모음에 씁니다. 파일 이름에 경로가 없으므로 두 번 클릭하여 파일로 이동하려면 현재 디렉터리가 필요합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_OutputDir( hwndView, L"C:\\Projects\\Hello" );
	Editor_OutputString( hwndView, L"main.cpp(12): error C2065: 'x': undeclared identifier\r\n", FLAG_OPEN_OUTPUT );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

EmEditor 버전 7.00 이상에서 지원됩니다.
