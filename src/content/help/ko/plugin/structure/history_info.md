# HISTORY\_INFO

[EVENT\_HISTORY 이벤트](../event/index)에서 사용됩니다.

```cpp
typedef struct _HISTORY_INFO {
	size_t cbSize;
	UINT nFlags;
	POINT_PTR ptTop;
	POINT_PTR ptBottom;
	UINT nChar;
	LPCWSTR pszString;
} HISTORY_INFO;
```

## 멤버

`cbSize`

이 데이터 구조체의 크기(바이트 단위)입니다. EVENT\_HISTORY 이벤트를 받기 전에 이 멤버는 sizeof( HISTORY\_INFO )여야 합니다.

`nFlags`

다음 값의 조합을 지정합니다. HISTORY\_TYPE\_MASK로 마스크한 값은 HISTORY\_INSERT\_CHAR 같은 작업 유형입니다. plugin.h에 정의된 다른 HISTORY\_\* 유형과 플래그도 설정될 수 있습니다.

| 값 | 의미 |
| --- | --- |
| HISTORY\_INSERT\_CHAR | 문자가 삽입되었습니다. |
| HISTORY\_BACK\_SPACE | 문자를 제거하기 위해 백스페이스 키를 눌렀습니다. |
| HISTORY\_DELETE\_CHAR | 문자를 제거하기 위해 Delete 키를 눌렀습니다. |
| HISTORY\_INSERT\_STRING | 문자열이 삽입되었습니다. |
| HISTORY\_DELETE\_STRING | 문자열이 삭제되었습니다. |
| HISTORY\_MODIFIED | 문서가 수정되었습니다. |
| HISTORY\_COMBINED | 이 기록 이벤트는 이전 이벤트와 결합되어야 합니다. |
| HISTORY\_CR\_ONLY | 제거된 문자는 CR만이었습니다. |
| HISTORY\_LF\_ONLY | 제거된 문자는 LF만이었습니다. |
| HISTORY\_SEL\_BOX | 삽입된 문자열은 세로 선택 영역이었습니다. |
| HISTORY\_INSIDE\_UNDO | 실행 취소 명령 안에서 수행된 작업입니다. |
| HISTORY\_INSIDE\_REDO | 다시 실행 명령 안에서 수행된 작업입니다. |

EmEditor는 내부적으로 사용하는 변경에 대해 이 외의 값도 보냅니다. 이 표에 없는 값은 무시하십시오.

`ptTop`

이 멤버에는 이전 커서 위치가 들어 있습니다. nFlags 멤버에 HISTORY\_INSERT\_STRING이 포함되어 있으면 이 멤버는 선택 영역의 시작 위치입니다.

`ptBottom`

nFlags 멤버에 HISTORY\_INSERT\_STRING이 포함되어 있으면 이 멤버는 선택 영역의 끝 위치입니다. 그렇지 않으면 이 멤버는 무시됩니다.

`nChar`

유형이 HISTORY\_INSERT\_CHAR이면 이 멤버에는 삽입된 문자가 들어 있습니다. 유형이 HISTORY\_BACK\_SPACE 또는 HISTORY\_DELETE\_CHAR이면 이 멤버에는 제거된 문자가 들어 있습니다.

`pszString`

유형이 HISTORY\_DELETE\_STRING이면 이 멤버에는 제거된 문자열이 들어 있습니다. 유형이 HISTORY\_INSERT\_STRING이면 이 멤버에 삽입된 문자열이 들어 있을 수 있지만, 일부 작업에서는 비어 있습니다. 삽입된 텍스트를 가져오려면 `ptTop`과 `ptBottom`을 사용하십시오.

## 버전

버전 9.00 이상에서 지원됩니다.
