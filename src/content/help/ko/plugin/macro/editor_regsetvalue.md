# Editor\_RegSetValue

EmEditor 설정에 따라 레지스트리 또는 INI 파일에 값을 설정합니다. 이 인라인 함수를 사용하거나 [EE\_REG\_SET\_VALUE](../message/ee_reg_set_value) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
LONG Editor_RegSetValue( HWND hwnd, DWORD dwKey, LPCWSTR pszConfig, LPCWSTR pszValue, DWORD dwType, const BYTE* lpData, DWORD cbData, DWORD dwFlags );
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

설정할 값의 이름을 지정합니다. 이 매개 변수가 NULL이고 dwType 매개 변수가 REG\_SZ이면 dwKey 및 pszConfig 매개 변수가 가리키는 키 전체가 그 안의 모든 항목과 함께 삭제됩니다.

`dwType`

lpData 매개 변수가 가리키는 데이터의 유형을 지정하려면 다음 값 중 하나를 지정합니다.

| 값 | 의미 |
| --- | --- |
| REG\_BINARY | 임의 형식의 이진 데이터입니다. |
| REG\_DWORD | 32비트 숫자입니다. |
| REG\_QWORD | 64비트 숫자입니다. |
| REG\_SZ | null로 끝나는 유니코드 문자열입니다. |

`lpData`

저장할 데이터입니다. REG\_SZ 유형의 경우 문자열은 null로 끝나야 합니다. 이 매개 변수가 NULL이면 pszValue로 지정한 값이 제거됩니다. 이 경우 값이 다른 유형이더라도 dwType에는 REG\_SZ를, cbData에는 0을 지정하십시오.

`cbData`

lpData 매개 변수가 가리키는 정보의 크기(바이트 단위)입니다. 데이터가 REG\_SZ 유형이면 cbData에 종료 null 문자의 크기가 포함되어야 합니다.

`dwFlags`

이진 데이터의 크기가 가변이면 이 매개 변수는 EE\_REG\_VARIABLE\_SIZE일 수 있습니다. 그렇지 않으면 0이어야 합니다.

## 반환 값

함수가 성공하면 반환 값은 ERROR\_SUCCESS입니다.

함수가 실패하면 반환 값은 Winerror.h에 정의된 0이 아닌 오류 코드입니다.

## 예시

다음 예시는 EmEditor의 설정에 문자열을 저장합니다. 프레임워크 함수 `GetModuleFile()`은 플러그 인의 이름을 반환하며, 이 이름으로 다른 플러그 인의 설정과 구분됩니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szPlugin[MAX_PATH];
	if( !GetModuleFile( szPlugin ) )  return;
	LPCWSTR pszValue = L"Hello";
	Editor_RegSetValue( hwndView, EEREG_EMEDITORPLUGIN, szPlugin, L"Greeting", REG_SZ, (const BYTE*)pszValue, (DWORD)( wcslen( pszValue ) + 1 ) * sizeof( WCHAR ), 0 );

	WCHAR sz[80] = { 0 };
	DWORD cb = sizeof( sz );
	Editor_RegQueryValue( hwndView, EEREG_EMEDITORPLUGIN, szPlugin, L"Greeting", REG_SZ, (BYTE*)sz, &cb, 0 );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

EmEditor 버전 7.00 이상에서 지원됩니다.
