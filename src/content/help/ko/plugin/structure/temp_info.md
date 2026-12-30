# TEMP\_INFO

[EE\_EDIT\_TEMP](../message/ee_edit_temp) 메시지 및 [EVENT\_TEMP\_SAVING 이벤트](../event/index)에서 사용됩니다.

```cpp
typedef struct _TEMP_INFO {
	size_t cbSize;
	LPCWSTR pszTempText;
	LPCWSTR pszTitle;
	LPCWSTR pszIconPath;
	LPCWSTR pszConfig;
	POINT_PTR ptInitialCaret;
	UINT nID;
	UINT nEncoding;
	UINT nFlags;
} TEMP_INFO;
```

## 멤버

`cbSize`

이 데이터 구조체의 크기(바이트 단위)입니다. [EE\_EDIT\_TEMP](../message/ee_edit_temp) 메시지를 보내기 전에 이 멤버를 sizeof( TEMP\_INFO )로 설정하십시오.

`pszTempText`

새 문서로 열 메모리상의 임시 텍스트를 지정합니다. NULL은 지정할 수 없습니다. 빈 문서를 열려면 빈 문자열(`L""`)을 지정하십시오.

`pszTitle`

새 문서의 제목을 지정합니다. NULL은 지정할 수 없습니다.

`pszIconPath`

새 문서에 사용할 아이콘의 경로와 파일 이름을 지정합니다. 아이콘이 없으면 빈 문자열(`L""`)을 지정하십시오. NULL은 지정할 수 없습니다.

`pszConfig`

새 문서가 사용할 구성의 이름을 지정합니다. NULL이거나 구성이 존재하지 않으면 새 파일에 사용하는 구성이 사용됩니다.

`ptInitialCaret`

초기 커서 위치를 논리 좌표로 지정합니다. 커서를 이동하지 않으려면 두 멤버를 모두 INT\_MIN으로 설정하십시오.

`nID`

임시 텍스트를 활성화하거나, 저장하거나, 닫을 때 ID를 지정합니다. 이러한 경우 ID는 0이 아니어야 합니다.

`nEncoding`

파일의 인코딩을 지정합니다. 0이면 새 파일에 사용하는 인코딩이 사용됩니다.

`nFlags`

다음 값 중 하나를 지정합니다.

| 값 | 의미 |
| --- | --- |
| TEMP\_INFO\_OPEN | nID가 0이면 임시 텍스트를 엽니다. nID가 0이 아니면 기존 임시 텍스트를 활성화합니다. |
| TEMP\_INFO\_CLOSE | nID로 지정한 임시 텍스트를 닫습니다. |
| TEMP\_INFO\_SAVE | nID로 지정한 임시 텍스트가 수정되었으면 저장합니다. |
| TEMP\_INFO\_NO\_ID | ID를 설정하지 않고 임시 텍스트를 엽니다. 이 플래그로 연 문서는 사용자가 **파일** 메뉴에서 **다른 이름으로 저장**을 선택하면 파일로 저장할 수 있습니다. 제목과 아이콘은 무시됩니다. 버전 25.4.3 이상에서 지원됩니다. |
| TEMP\_INFO\_ALLOW\_SAVE\_AS | TEMP\_INFO\_OPEN과 함께 사용할 수 있습니다. 문서는 ID를 유지하지만, **파일** 메뉴의 **저장**과 **다른 이름으로 저장**은 텍스트를 돌려보내는 대신 파일로 저장합니다. 저장한 문서는 더 이상 임시 텍스트가 아닙니다. 버전 26.5.1 이상에서 지원됩니다. |

[EVENT\_TEMP\_SAVING](../event/index) 이벤트에서 이 필드는 텍스트가 저장될 때 0, 텍스트가 닫히는 중이어서 저장될 때 TEMP\_INFO\_CLOSED, nID로 지정한 임시 텍스트가 닫힐 때 TEMP\_INFO\_QUIT입니다. TEMP\_INFO\_QUIT이면 `pszTempText`는 NULL입니다. [EE\_EDIT\_TEMP](../message/ee_edit_temp) 메시지는 TEMP\_INFO\_QUIT를 무시합니다.

## 버전

버전 9.00 이상에서 지원됩니다.
