# REG\_QUERY\_VALUE\_INFO

[EE\_REG\_QUERY\_VALUE 메시지](../message/ee_reg_query_value)에서 사용됩니다.

```cpp
typedef struct _REG_QUERY_VALUE_INFO {
	size_t cbSize;
	DWORD dwKey;
	LPCWSTR pszConfig;
	LPCWSTR pszValue;
	DWORD dwType;
	BYTE* lpData;
	DWORD* lpcbData;
	DWORD dwFlags;
} REG_QUERY_VALUE_INFO;
```

## 멤버

`cbSize`

이 데이터 구조체의 크기(바이트 단위)입니다. 이 멤버를 sizeof( REG\_QUERY\_VALUE\_INFO )로 설정하십시오.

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

## 버전

버전 7.00 이상에서 지원됩니다.
