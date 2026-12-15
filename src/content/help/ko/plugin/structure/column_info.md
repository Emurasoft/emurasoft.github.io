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

정렬할 열을 지정합니다.

`nFlags`

다음 값의 조합을 지정합니다.

|     |     |
| --- | --- |
| SORT\_ASCEND | 오름차순으로 정렬합니다. |
| SORT\_DESCEND | 내림차순으로 정렬합니다. |
| SORT\_DATE | 날짜와 시간을 정렬합니다. |
| SORT\_LENGTH | 텍스트를 길이순으로 정렬합니다. |
| SORT\_NUM | 숫자를 정렬합니다. |
| SORT\_OCCURRENCE | 출현 빈도로 정렬합니다. |
| SORT\_TEXT | 텍스트를 알파벳순으로 정렬합니다. |
| SORT\_WORDS | 텍스트를 단어 수에 따라 정렬합니다. |

## 버전

EmEditor Professional 버전 16.4 이상에서 지원됩니다.
