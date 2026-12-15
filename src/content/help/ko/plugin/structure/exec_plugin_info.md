# EXEC\_PLUGIN\_INFO

[EE\_EXEC\_PLUGIN](../message/ee_exec_plugin) 메시지에서 사용됩니다.

```cpp
typedef struct _EXEC_PLUGIN_INFO {
	UINT cbSize;
	LONG nFlags;
	LPCWSTR pszName;
	WPARAM wParam;
	LPARAM lParam;
	LONG_PTR nResult;
} EXEC_PLUGIN_INFO;
```

## 필드

`cbSize`

이 구조체의 크기 sizeof( EXEC\_PLUGIN\_INFO )를 지정합니다.

`nFlags`

다음 값의 조합을 지정합니다. PLUGIN\_FLAG\_EXEC\_COMMAND, PLUGIN\_FLAG\_USER\_MSG, PLUGIN\_FLAG\_QUERY\_STATUS는 서로 배타적으로 지정해야 합니다.

|     |     |
| --- | --- |
| PLUGIN\_FLAG\_EXEC\_COMMAND | 사용자가 플러그 인 명령을 선택한 것처럼 플러그 인을 실행합니다. 이 값을 지정하면 wParam 및 lParam 매개 변수는 무시됩니다. |
| PLUGIN\_FLAG\_USER\_MSG | wParam 및 lParam 매개 변수를 사용하여 플러그 인에 메시지를 보냅니다. |
| PLUGIN\_FLAG\_QUERY\_STATUS | 플러그 인의 상태를 가져옵니다. 이 값을 지정하면 wParam 및 lParam 매개 변수는 무시됩니다. |
| PLUGIN\_FLAG\_ABSOLUTE\_PATH | pszName에 파일의 전체 경로가 포함됩니다. 이 플래그를 지정하지 않으면 플러그 인은 기본 플러그 인 폴더, 즉 EmEditor 설치 폴더의 PlugIns 하위 폴더에 있어야 합니다. |

`pszName`

플러그 인 파일 이름을 지정합니다.

`wParam`

플러그 인에 보낼 첫 번째 매개 변수를 지정합니다. 매개 변수의 의미는 각 플러그 인에 따라 다릅니다.

`lParam`

플러그 인에 보낼 두 번째 매개 변수를 지정합니다. 매개 변수의 의미는 각 플러그 인에 따라 다릅니다.

`nResult`

결과를 받습니다. PLUGIN\_FLAG\_USER\_MSG를 지정했으면 플러그 인이 반환하는 값입니다. PLUGIN\_FLAG\_QUERY\_STATUS를 지정했으면 다음 값의 조합입니다. 그 밖의 경우에는 0입니다.

|     |     |
| --- | --- |
| STATUS\_ENABLED | 플러그 인 명령이 사용 가능합니다. |
| STATUS\_LATCHED | 플러그 인 명령이 선택(체크)되어 있습니다. |

## 버전

EmEditor Professional 버전 15.5 이상에서 지원됩니다.
