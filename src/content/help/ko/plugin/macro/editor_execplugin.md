# Editor\_ExecPlugin

지정한 플러그 인을 실행합니다. 이 인라인 함수를 사용하거나 [EE\_EXEC\_PLUGIN](../message/ee_exec_plugin) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
HRESULT Editor_ExecPlugin( HWND hwnd, LPCWSTR pszName, LONG nFlags, WPARAM wParam, LPARAM lParam, LONG_PTR* pnResult );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pszName`

플러그 인 파일 이름을 지정합니다.

`nFlags`

다음 값의 조합을 지정합니다. PLUGIN\_FLAG\_EXEC\_COMMAND, PLUGIN\_FLAG\_USER\_MSG, PLUGIN\_FLAG\_QUERY\_STATUS는 서로 배타적으로 지정해야 합니다.

| 값 | 의미 |
| --- | --- |
| PLUGIN\_FLAG\_EXEC\_COMMAND | 사용자가 플러그 인 명령을 선택한 것처럼 플러그 인을 실행합니다. 이 값을 지정하면 wParam 및 lParam 매개 변수는 무시됩니다. |
| PLUGIN\_FLAG\_USER\_MSG | wParam 및 lParam 매개 변수를 사용하여 플러그 인에 메시지를 보냅니다. |
| PLUGIN\_FLAG\_QUERY\_STATUS | 플러그 인의 상태를 가져옵니다. 이 값을 지정하면 wParam 및 lParam 매개 변수는 무시됩니다. |
| PLUGIN\_FLAG\_ABSOLUTE\_PATH | pszName에 파일의 전체 경로가 포함됩니다. 이 플래그를 지정하지 않으면 플러그 인은 기본 플러그 인 폴더, 즉 EmEditor 설치 폴더의 PlugIns 하위 폴더에 있어야 합니다. |

`wParam`

플러그 인에 보낼 첫 번째 매개 변수를 지정합니다. 매개 변수의 의미는 각 플러그 인에 따라 다릅니다.

`lParam`

플러그 인에 보낼 두 번째 매개 변수를 지정합니다. 매개 변수의 의미는 각 플러그 인에 따라 다릅니다.

`pnResult`

결과를 받을 변수에 대한 포인터입니다. 이 매개 변수는 NULL일 수 있습니다. PLUGIN\_FLAG\_EXEC\_COMMAND를 지정했으면 결과는 0입니다. PLUGIN\_FLAG\_USER\_MSG를 지정했으면 결과의 의미는 각 플러그 인에 따라 다릅니다. PLUGIN\_FLAG\_QUERY\_STATUS를 지정했으면 결과는 다음 값의 조합입니다.

| 값 | 의미 |
| --- | --- |
| STATUS\_ENABLED | 플러그 인이 사용 가능합니다. |
| STATUS\_LATCHED | 플러그 인이 선택(체크)되어 있습니다. |

## 반환 값

플러그 인을 찾으면 반환 값은 S\_OK입니다. PLUGIN\_FLAG\_EXEC\_COMMAND를 지정한 경우, 플러그 인의 명령이 비활성화되어 있어 아무것도 실행되지 않아도 마찬가지입니다. 플러그 인이 EmEditor에 로드되어 있지 않으면 반환 값은 E\_CANNOT\_FIND\_PLUGIN입니다. PLUGIN\_FLAG\_USER\_MSG를 지정했는데 플러그 인이 PlugInProc 함수를 내보내지 않으면 반환 값은 E\_NOTIMPL입니다.

## 예시

다음 예시는 단어 개수 플러그 인을 실행하고, 플러그 인을 찾을 수 없으면 메시지를 표시합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const HRESULT hr = Editor_ExecPlugin( hwndView, L"WordCount.dll", PLUGIN_FLAG_EXEC_COMMAND, 0, 0, NULL );
	if( hr == E_CANNOT_FIND_PLUGIN ){
		MessageBoxW( hwndView, L"The plug-in is not found.", L"My Plug-in", MB_OK );
	}
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

EmEditor Professional 버전 15.5 이상에서 지원됩니다.
