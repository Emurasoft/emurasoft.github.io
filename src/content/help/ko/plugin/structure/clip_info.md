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

종료 NULL 문자를 포함한 버퍼의 크기를 문자 단위로 지정합니다.

`iPos`

클립보드 기록의 위치를 지정합니다. `nAction`에 CI\_GET\_CLIP을 지정한 상태에서 (UINT)-1을 지정하면 클립보드 기록이 아닌 실제 클립보드 내용을 가져옵니다.

`nAction`

다음 값 중 하나를 지정합니다. 단, CI\_INSERT\_CLIP만 CI\_FLAG\_NO\_UPDATE\_REAL\_CLIP과 함께 사용할 수 있습니다.

|     |     |
| --- | --- |
| CI\_GET\_CLIP | 클립보드 기록의 지정한 위치에 있는 텍스트를 가져옵니다. |
| CI\_INSERT\_CLIP | 클립보드 기록의 지정한 위치에 텍스트를 삽입합니다. |
| CI\_REMOVE\_CLIP | 클립보드 기록의 지정한 위치에 있는 텍스트를 제거합니다. |
| CI\_GET\_POS | 클립보드 기록의 현재 위치를 가져옵니다. |
| CI\_SET\_POS | 클립보드 기록의 현재 위치를 설정합니다. |
| CI\_ROTATE\_CLIP | 클립보드 기록의 현재 위치를 순환합니다. |
| CI\_MOVE\_CLIP | 클립보드 기록의 지정한 위치를 다른 위치로 이동합니다. |
| CI\_FLAG\_NO\_UPDATE\_REAL\_CLIP | 현재 실제 클립보드 내용이 클립보드 기록으로 바뀌지 않도록 합니다. 이 값은 CI\_INSERT\_CLIP과 함께 사용할 수 있습니다. |

`nFlags`

nAction이 CI\_INSERT\_CLIP 또는 CI\_REMOVE\_CLIP이면 이 값은 삽입하거나 제거할 클립보드의 형식을 지정합니다. nAction이 CI\_GET\_CLIP이면 이 값에 실제 클립보드 형식이 채워집니다. nAction이 CI\_MOVE\_CLIP이면 이 값은 대상 위치입니다. 그 밖의 경우 이 값은 무시되며 0이어야 합니다. 이 값이 필요한 경우 다음 값 중 하나입니다.

|     |     |
| --- | --- |
| SEL\_TYPE\_CHAR | 클립보드 형식이 일반 텍스트입니다. |
| SEL\_TYPE\_LINE | 클립보드 형식이 텍스트 줄입니다. |
| SEL\_TYPE\_BOX | 클립보드 형식이 텍스트의 세로 선택 영역입니다. |

## 버전

버전 9.00 이상에서 지원됩니다.
