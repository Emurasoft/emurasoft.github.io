# Editor\_RegQueryValue

EmEditor 설정에 따라 레지스트리 또는 INI 파일에서 지정한 값의 데이터를 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_REG\_QUERY\_VALUE](../message/ee_reg_query_value) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
LONG Editor_RegQueryValue( HWND hwnd, DWORD dwKey, LPCWSTR pszConfig, LPCWSTR pszValue, DWORD dwType, BYTE* lpData, DWORD* lpcbData, DWORD dwFlags );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`dwKey`

키를 지정하려면 다음 값 중 하나를 지정합니다. EEREG\_CONFIG, EEREG\_EMEDITORPLUGIN 및 EEREG\_EMEDITORUSERS는 키를 지정하기 위해 pszConfig 매개 변수가 필요합니다.

| 값 | 의미 |
| --- | --- |
| EEREG\_COMMON | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditor v3\\Common 또는 eeCommon.ini\\\[Common\] |
| EEREG\_REGIST | HKEY\_CURRENT\_USER\\Software\\EmSoft\\Regist 또는 eeCommon.ini\\\[Regist\] |
| EEREG\_LM\_COMMON | HKEY\_LOCAL\_MACHINE\\SOFTWARE\\EmSoft\\EmEditor v3\\Common 또는 eeLM.ini\\\[Common\] |
| EEREG\_LM\_REGIST | HKEY\_LOCAL\_MACHINE\\SOFTWARE\\EmSoft\\Regist 또는 eeLM.ini\\\[Regist\] |
| EEREG\_CONFIG | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditor v3\\Config\\(pszConfig) 또는 eeConfig.ini\\\[(pszConfig)\] |
| EEREG\_EMEDITORPLUGIN | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditorPlugIns\\(pszConfig) 또는 eePlugins.ini\\\[(pszConfig)\] |
| EEREG\_EMEDITORUSERS | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditorUsers\\(pszConfig) 또는 eeUsers.ini\\\[(pszConfig)\] |

`pszConfig`

EEREG\_CONFIG, EEREG\_EMEDITORPLUGIN 또는 EEREG\_EMEDITORUSERS를 선택한 경우 키를 지정하는 추가 문자열을 지정합니다.

`pszValue`

가져올 값의 이름을 지정합니다.

`dwType`

lpData 매개 변수가 가리키는 데이터의 유형을 지정하려면 다음 값 중 하나를 지정합니다.

| 값 | 의미 |
| --- | --- |
| REG\_BINARY | 임의 형식의 이진 데이터입니다. |
| REG\_DWORD | 32비트 숫자입니다. |
| REG\_QWORD | 64비트 숫자입니다. |
| REG\_SZ | null로 끝나는 유니코드 문자열입니다. |

`lpData`

값의 데이터를 받을 버퍼에 대한 포인터입니다. 데이터가 REG\_BINARY 유형이고 EE\_REG\_VARIABLE\_SIZE로 저장된 경우에만 이 매개 변수는 NULL일 수 있습니다. 이 경우 lpcbData가 가리키는 변수에 데이터의 크기가 저장됩니다.

`lpcbData`

lpData 매개 변수가 가리키는 버퍼의 크기(바이트 단위)를 지정하는 변수에 대한 포인터입니다. 설정이 레지스트리에 있으면 함수가 반환된 후 이 변수에는 lpData에 복사된 데이터의 크기가 들어 있습니다. 설정이 INI 파일에 있으면 이 변수는 변경되지 않으며, REG\_BINARY의 경우 이 변수의 값은 저장된 데이터의 크기와 정확히 같아야 합니다. INI 파일의 REG\_SZ의 경우 버퍼에 들어가지 않는 텍스트는 잘리지만 반환 값은 ERROR\_SUCCESS입니다.

`dwFlags`

0 또는 다음 값을 지정합니다.

| 값 | 의미 |
| --- | --- |
| REG\_QUERY\_DEFAULT | 현재 값 대신 기본값을 가져옵니다. 이 값은 `dwKey`가 EEREG\_COMMON이고 `dwType`이 REG\_DWORD인 경우에만 지원됩니다. 버전 25.1.3 이상에서 지원됩니다. |

## 반환 값

함수가 성공하면 반환 값은 ERROR\_SUCCESS입니다.

함수가 실패하면 반환 값은 Winerror.h에 정의된 0이 아닌 오류 코드입니다.

## 예시

다음 예시는 플러그 인을 실행한 횟수를 셉니다. 이 횟수는 EmEditor를 닫아도 유지됩니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szPlugin[MAX_PATH];
	if( !GetModuleFile( szPlugin ) )  return;

	DWORD dwCount = 0;
	DWORD cb = sizeof( dwCount );
	if( Editor_RegQueryValue( hwndView, EEREG_EMEDITORPLUGIN, szPlugin, L"Count", REG_DWORD, (BYTE*)&dwCount, &cb, 0 ) != ERROR_SUCCESS ){
		dwCount = 0;   // 값이 아직 없음
	}
	dwCount++;
	Editor_RegSetValue( hwndView, EEREG_EMEDITORPLUGIN, szPlugin, L"Count", REG_DWORD, (const BYTE*)&dwCount, sizeof( dwCount ), 0 );

	WCHAR sz[80];
	swprintf_s( sz, L"This plug-in was run %u times.", dwCount );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

EmEditor 버전 7.00 이상에서 지원됩니다.
