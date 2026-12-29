# RUN\_MACRO\_INFO

[EE\_RUN\_MACRO](../message/ee_run_macro) 메시지에서 사용됩니다.

```cpp
typedef struct _RUN_MACRO_INFO {
	size_t cbSize;
	LPCWSTR pszMacroFile;
	LPCWSTR pszText;
	UINT nFlags;
	int nDefMacroLang;
	POINT_PTR ptOrgPos;
	POINT_PTR ptCodePos;
	POINT_PTR ptErrorPos;
	HGLOBAL hstrResult;
} RUN_MACRO_INFO;
```

## 멤버

`cbSize`

이 데이터 구조체의 크기(바이트 단위)입니다. EE\_RUN\_MACRO 메시지를 보내기 전에 이 멤버를 sizeof( RUN\_MACRO\_INFO )로 설정하십시오.

`pszMacroFile`

실행할 매크로 파일의 경로와 파일 이름을 지정합니다.

`pszText`

실행할 메모리상의 매크로 텍스트를 지정합니다.

`nFlags`

다음 값 중 하나를 지정합니다.

| 값 | 의미 |
| --- | --- |
| RUN\_FILE | pszMacroFile 매개 변수가 유효합니다. |
| RUN\_TEXT | pszText 매개 변수가 유효합니다. |

다음 값을 조합할 수 있습니다.

| 값 | 의미 |
| --- | --- |
| MACRO\_SYNC\_ONLY | 매크로를 동기적으로 실행합니다. 버전 22.2 이상에서 지원됩니다. |

`nDefMacroLang`

다음 값 중 하나를 지정합니다.

| 값 | 의미 |
| --- | --- |
| MACRO\_LANG\_JSCRIPT | 매크로가 JScript입니다. |
| MACRO\_LANG\_V8 | 매크로가 V8입니다. 버전 22.1 이상에서 지원됩니다. |
| MACRO\_LANG\_VBSCRIPT | 매크로가 VBScript입니다. |
| MACRO\_LANG\_UNKNOWN | 매크로 언어를 알 수 없습니다. |

`ptOrgPos`

매크로가 `Interface` 개체의 `x` 및 `y` 속성으로 읽는 위치를 0부터 시작하는 값으로 지정합니다. 매크로는 1부터 시작하는 값을 받습니다. 필요하지 않으면 { 0, 0 }을 지정하십시오.

`ptCodePos`

문서에서 매크로 텍스트가 있는 위치를 0부터 시작하는 값으로 지정합니다. EmEditor는 이 위치를 오류의 위치에 더합니다. 텍스트가 문서의 일부가 아니면 { 0, 0 }을 지정하십시오.

`ptErrorPos`

출력. 반환 값이 S\_EDIT\_TEMP이면 오류의 0부터 시작하는 위치를 받습니다. 그렇지 않으면 변경되지 않습니다.

`hstrResult`

출력. 매크로가 반환하는 출력 문자열의 핸들을 받습니다. 호출자는 GlobalFree 함수를 사용하여 이 핸들을 해제해야 합니다.

## 버전

버전 9.00 이상에서 지원됩니다.
