# CONVERT\_CSV\_INFO

[EE\_CONVERT\_CSV](../message/ee_convert_csv) 메시지에서 사용됩니다.

```cpp
typedef struct _CONVERT_CSV_INFO {
	UINT cbSize;
	int iDestMode;
	UINT nFlags;
	int nSepCount;
	const int* pcxSepWidths;
} CONVERT_CSV_INFO;
```

## 필드

`cbSize`

sizeof( CONVERT\_CSV\_INFO )를 지정합니다.

`iDestMode`

현재 문서를 변환할 CSV 형식의 인덱스를 지정합니다. 0은 고정 폭 열 형식(CSV 아님)을 의미합니다. 1은 **사용자 지정** 대화 상자의 **CSV 형식** 페이지에서 처음 정의된 형식(기본값은 쉼표로 구분)을 의미합니다.

`nFlags`

다음 값의 조합을 지정할 수 있습니다.

| 값 | 의미 |
| --- | --- |
| CSV\_HALF\_WIDTH | 속도를 높이기 위해 모든 문자를 반각 문자로 간주합니다. |
| CSV\_DISCARD\_UNDO | 속도를 높이기 위해 실행 취소 정보를 버립니다. |
| CSV\_TRUNCATE\_UNFIT | 문자열 길이가 열 너비를 넘으면 문자열을 자릅니다. 버전 23.0 이상에서 지원됩니다. |
| CSV\_PROMPT\_INVALID | 잘못된 형식이 감지되면 경고합니다. 버전 23.0 이상에서 지원됩니다. |

`nSepCount`

현재 문서가 CSV 문서가 아니고 고정 너비 열의 현재 문서를 CSV 문서로 변환하려는 경우, 이 매개 변수는 구분 기호의 개수를 지정하며 `pcxSepWidths` 매개 변수에 지정한 배열의 크기와 같아야 합니다. 현재 문서가 CSV 문서이면 이 매개 변수는 무시됩니다.

`pcxSepWidths`

`nSepCount` 매개 변수가 0이 아니면 구분 기호 사이의 너비를 나타내는 정수 배열을 지정합니다.

## 버전

버전 19.8 이상에서 지원됩니다.
