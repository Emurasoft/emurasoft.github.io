# CLIP\_INFO

[EE\_CLIP\_HISTORY](../message/ee_clip_history) 메시지에서 사용됩니다.

```cpp
typedef struct _CLIP_INFO {
	size_t cbSize;
	LPWSTR pszBuf;
	UINT cchBuf;
	UINT iPos;
	UINT nAction;
	UINT nFlags;
} CLIP_INFO;
```

## 멤버

`cbSize`

이 데이터 구조체의 크기(바이트 단위)입니다. [EE\_CLIP\_HISTORY](../message/ee_clip_history) 메시지를 보내기 전에 이 멤버를 sizeof( CLIP\_INFO )로 설정하십시오.

`pszBuf`

텍스트를 받을 버퍼 또는 삽입할 텍스트를 지정합니다.

`cchBuf`

종료 NULL 문자를 포함한 버퍼의 크기를 문자 단위로 지정합니다. CI\_GET\_CLIP에서 0이면 필요한 크기만 반환되며, `pszBuf`는 NULL일 수 있습니다. 버퍼가 클립보드 기록의 항목보다 작으면 텍스트는 복사되지 않습니다.

`iPos`

클립보드 기록의 위치를 지정합니다. `nAction`에 CI\_GET\_CLIP을 지정한 상태에서 (UINT)-1을 지정하면 클립보드 기록이 아닌 실제 클립보드 내용을 가져옵니다. 클립보드 기록이 비어 있으면 반환 값은 -1입니다.

`nAction`

다음 값 중 하나를 지정합니다.

| 값 | 의미 |
| --- | --- |
| CI\_GET\_CLIP | 클립보드 기록의 지정한 위치에 있는 텍스트를 가져옵니다. |
| CI\_INSERT\_CLIP | 클립보드 기록의 지정한 위치에 텍스트를 삽입합니다. |
| CI\_REMOVE\_CLIP | 클립보드 기록의 지정한 위치에 있는 텍스트를 제거합니다. |
| CI\_GET\_CLIP\_POS | 클립보드 기록의 현재 위치를 가져옵니다. |
| CI\_SET\_CLIP\_POS | 클립보드 기록의 현재 위치를 설정합니다. |
| CI\_ROTATE\_CLIP | 클립보드 기록을 순환합니다. `iPos`가 양수이면 첫 번째 항목이 끝으로 이동합니다. `iPos`가 음수이면(예: (UINT)-1) 마지막 항목이 맨 앞으로 이동합니다. 버전 26.5.3 이하에서는 CI\_ROTATE\_CLIP을 사용하면 이동하는 항목의 텍스트가 손상됩니다. 대신 CI\_MOVE\_CLIP을 사용하십시오. |
| CI\_MOVE\_CLIP | 클립보드 기록의 지정한 위치를 다른 위치로 이동합니다. 버전 20.1 이상에서 지원됩니다. |
| CI\_GET\_CLIP\_TYPE | 텍스트를 가져오지 않고 지정한 위치의 클립보드 형식을 `nFlags` 필드로 가져옵니다. 버전 22.0 이상에서 지원됩니다. |
| CI\_CLIP\_AVAILABLE | 클립보드 기록의 지정한 위치에 텍스트가 있으면 TRUE를 반환합니다. `nFlags`에 CI\_FLAG\_HTML이 포함되어 있으면 HTML 텍스트가 있을 때 TRUE를 반환합니다. 위치가 존재하지 않으면 -1을 반환하므로, 반환 값을 TRUE와 비교하십시오. 버전 21.0 이상에서 지원됩니다. |

`nFlags`

nAction이 CI\_INSERT\_CLIP이면 이 값은 삽입할 텍스트의 형식을 지정합니다. nAction이 CI\_REMOVE\_CLIP이면 항목을 제거하기 위해 SEL\_TYPE\_CHAR를 지정하십시오. SEL\_TYPE\_LINE 또는 SEL\_TYPE\_BOX를 지정하면 해당 형식의 항목이 일반 텍스트로 변경되며, 항목은 제거되지 않습니다. nAction이 CI\_GET\_CLIP 또는 CI\_GET\_CLIP\_TYPE이면 이 값에 실제 클립보드 형식이 채워집니다. nAction이 CI\_MOVE\_CLIP이면 이 값은 대상 위치입니다. 그 밖의 경우 아래에 나열된 플래그를 제외하고 이 값은 0이어야 합니다. 형식이 필요한 경우 다음 값 중 하나입니다.

| 값 | 의미 |
| --- | --- |
| SEL\_TYPE\_CHAR | 클립보드 형식이 일반 텍스트입니다. |
| SEL\_TYPE\_LINE | 클립보드 형식이 텍스트 줄입니다. |
| SEL\_TYPE\_BOX | 클립보드 형식이 텍스트의 세로 선택 영역입니다. |
| SEL\_TYPE\_CELL | 클립보드 형식이 CSV 문서의 셀입니다. |
| SEL\_TYPE\_TSV | 클립보드에 Excel과 같은 스프레드시트 프로그램에서 복사한 셀이 있습니다. 이 값은 `iPos`가 (UINT)-1인 경우에만 반환됩니다. |

nAction이 CI\_MOVE\_CLIP인 경우를 제외하고, 이 필드에는 다음 값을 조합할 수 있습니다.

| 값 | 의미 |
| --- | --- |
| CI\_FLAG\_NO\_UPDATE\_REAL\_CLIP | 현재 실제 클립보드 내용이 클립보드 기록으로 바뀌지 않도록 합니다. |
| CI\_FLAG\_HTML | nAction이 CI\_GET\_CLIP이면 일반 텍스트 대신 HTML 텍스트를 가져오고, nAction이 CI\_CLIP\_AVAILABLE이면 HTML 텍스트를 확인합니다. 버전 21.0 이상에서 지원됩니다. `iPos`가 (UINT)-1이면 이 플래그를 지정해도 HTML 텍스트를 가져오지 않습니다. |

## 버전

버전 9.00 이상에서 지원됩니다.
