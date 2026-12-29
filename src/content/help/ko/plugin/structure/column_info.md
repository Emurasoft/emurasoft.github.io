# COLUMN\_INFO

[SORT\_INFO 구조체](sort_info)에서 사용됩니다.

```cpp
typedef struct _COLUMN_INFO {
	int iCol;
	UINT nFlags;
} COLUMN_INFO;
```

## 필드

`iCol`

정렬할 열의 인덱스를 0부터 시작하는 값으로 지정합니다. 줄 전체를 기준으로 정렬하려면 -1을 지정합니다. [SORT\_INFO 구조체](sort_info)의 `nFlags` 필드에 SORT\_COLUMNS를 지정하면 이 필드는 열 정렬의 기준이 되는 셀이 있는 논리 줄 번호를 0부터 시작하는 값으로 지정합니다.

`nFlags`

다음 값의 조합을 지정합니다.

| 값 | 의미 |
| --- | --- |
| SORT\_ASCEND | 오름차순으로 정렬합니다. |
| SORT\_DESCEND | 내림차순으로 정렬합니다. |
| SORT\_DATE | 날짜와 시간을 정렬합니다. |
| SORT\_DELETE\_DUPLICATE | 줄을 정렬하는 대신 중복된 줄을 삭제합니다. |
| SORT\_IPV4 | IPv4 주소를 정렬합니다. |
| SORT\_IPV6 | IPv6 주소를 정렬합니다. |
| SORT\_LENGTH | 텍스트를 길이순으로 정렬합니다. |
| SORT\_NUM | 숫자를 정렬합니다. |
| SORT\_OCCURRENCE | 출현 빈도로 정렬합니다. |
| SORT\_RANDOM | 무작위로 정렬합니다. |
| SORT\_REVERSE | 역순으로 정렬합니다. |
| SORT\_SIMILARITY | 현재 줄과의 유사도로 정렬합니다. 버전 25.1 이상에서 지원됩니다. |
| SORT\_TEXT | 텍스트를 알파벳순으로 정렬합니다. |
| SORT\_WORDS | 텍스트를 단어 수에 따라 정렬합니다. |

## 버전

EmEditor Professional 버전 16.4 이상에서 지원됩니다.
