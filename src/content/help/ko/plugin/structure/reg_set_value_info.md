# REG\_SET\_VALUE\_INFO

[EE\_REG\_SET\_VALUE 메시지](../message/ee_reg_set_value)에서 사용됩니다.

```cpp
typedef struct _REG_SET_VALUE_INFO {
	size_t cbSize;
	DWORD dwKey;
	LPCWSTR pszConfig;
	LPCWSTR pszValue;
	DWORD dwType;
	const BYTE* lpData;
	DWORD cbData;
	DWORD dwFlags;
} REG_SET_VALUE_INFO;
```

## 멤버

`cbSize`

이 데이터 구조체의 크기(바이트 단위)입니다. 이 멤버를 sizeof( REG\_SET\_VALUE\_INFO )로 설정하십시오.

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

저장할 데이터입니다. REG\_SZ 형식의 경우 문자열은 null로 끝나야 합니다. 이 매개 변수가 NULL이면 pszValue로 지정한 값이 제거됩니다. 이 경우 값이 다른 형식이더라도 dwType에는 REG\_SZ를, cbData에는 0을 지정하십시오.

`cbData`

lpData 매개 변수가 가리키는 정보의 크기(바이트 단위)입니다. 데이터가 REG\_SZ 유형이면 cbData에 종료 null 문자의 크기가 포함되어야 합니다.

`dwFlags`

이진 데이터의 크기가 가변이면 이 매개 변수는 EE\_REG\_VARIABLE\_SIZE일 수 있습니다. 그렇지 않으면 0이어야 합니다.

## 버전

버전 7.00 이상에서 지원됩니다.
