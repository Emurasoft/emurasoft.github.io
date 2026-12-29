# JOIN\_INFO

[EE\_JOIN](../message/ee_join) 메시지에서 사용됩니다.

```cpp
typedef struct _JOIN_INFO {
	UINT cbSize;
	UINT flags;
	LPCWSTR pszDocument1;
	LPCWSTR pszDocument2;
	LPCWSTR pszColumn1;
	LPCWSTR pszColumn2;
	LPCWSTR pszSelect;
	UINT iDocument3;
	int nLimit;
	LPCWSTR pszSeparator;
} JOIN_INFO;
```

## 필드

`cbSize`

이 구조체의 크기 sizeof( JOIN\_INFO )를 지정합니다. JOIN\_INFO\_V1\_SIZE도 허용되며, 이 경우 `nLimit` 및 `pszSeparator` 필드는 사용되지 않습니다.

`flags`

다음 값의 조합을 지정합니다.

| 값 | 의미 |
| --- | --- |
| JOIN\_FLAG\_UNIQUE\_KEY\_1 | 첫 번째 문서의 지정한 열에 고유 키가 포함되어 있습니다. |
| JOIN\_FLAG\_UNIQUE\_KEY\_2 | 두 번째 문서의 지정한 열에 고유 키가 포함되어 있습니다. |
| JOIN\_FLAG\_INCLUDE\_ALL\_1 | 첫 번째 문서의 모든 줄을 출력에 포함합니다. 첫 번째 문서의 줄에 일치하는 항목이 없으면 출력 문서에 빈 셀이 포함됩니다. |
| JOIN\_FLAG\_INCLUDE\_ALL\_2 | 두 번째 문서의 모든 줄을 출력에 포함합니다. 두 번째 문서의 줄에 일치하는 항목이 없으면 출력 문서에 빈 셀이 포함됩니다. |
| JOIN\_FLAG\_MATCH\_CASE | 대/소문자를 구분합니다. |
| JOIN\_FLAG\_SIMPLE\_JOIN | 키를 비교하지 않고 두 문서를 병합합니다. 이 값을 지정하면 `pszColumn1` 및 `pszColumn2` 매개 변수는 무시됩니다. |
| JOIN\_FLAG\_IGNORE\_HEADINGS\_1 | 첫 번째 문서의 머리글을 무시하여, 첫 번째 문서의 머리글이 병합된 문서에 유지되도록 합니다. |
| JOIN\_FLAG\_IGNORE\_HEADINGS\_2 | 두 번째 문서의 머리글을 무시합니다. |
| JOIN\_FLAG\_CONTAIN | Key1이 Key2를 포함합니다. 버전 20.0 이상에서 지원됩니다. |
| JOIN\_FLAG\_START\_WITH | Key1이 Key2로 시작합니다. 버전 20.0 이상에서 지원됩니다. |
| JOIN\_FLAG\_END\_WITH | Key1이 Key2로 끝납니다. 버전 20.0 이상에서 지원됩니다. |
| JOIN\_FLAG\_MATCH\_SPLIT\_BOTH | 분리된 두 문자열이 일치합니다. 버전 20.0 이상에서 지원됩니다. |
| JOIN\_FLAG\_MATCH\_SPLIT\_ONE | Key1이 분리된 Key2와 일치합니다. 버전 20.0 이상에서 지원됩니다. |
| JOIN\_FLAG\_FUZZY | 유사 일치를 사용합니다. 이 플래그는 JOIN\_FLAG\_END\_WITH, JOIN\_FLAG\_MATCH\_SPLIT\_BOTH 또는 JOIN\_FLAG\_MATCH\_SPLIT\_ONE과 함께 지정할 수 없습니다. 이 플래그를 지정하면 처리가 느려집니다. 버전 22.0 이상에서 지원됩니다. |
| JOIN\_FLAG\_SWAP | JOIN\_FLAG\_CONTAIN, JOIN\_FLAG\_START\_WITH, JOIN\_FLAG\_END\_WITH 또는 JOIN\_FLAG\_MATCH\_SPLIT\_ONE도 지정한 경우 Key1과 Key2를 서로 바꿉니다. 이때 \_1로 끝나는 플래그는 두 번째 문서에 적용되고, \_2로 끝나는 플래그는 첫 번째 문서에 적용됩니다. 버전 20.0 이상에서 지원됩니다. |

JOIN\_FLAG\_SIMPLE\_JOIN, JOIN\_FLAG\_CONTAIN, JOIN\_FLAG\_START\_WITH, JOIN\_FLAG\_END\_WITH, JOIN\_FLAG\_MATCH\_SPLIT\_BOTH, JOIN\_FLAG\_MATCH\_SPLIT\_ONE은 서로 조합할 수 없습니다. 이 중 어느 것도 지정하지 않으면 키 전체가 일치해야 합니다.

`pszDocument1`

첫 번째 문서를 식별하는 문자열을 지정합니다. 이 값은 파일 이름, 전체 경로를 포함한 파일 이름 또는 콜론(:) 뒤에 현재 그룹에서의 1부터 시작하는 문서 인덱스를 붙인 값일 수 있습니다. 예: "filename.csv", "C:\\data\\filename.csv" 또는 ":2". 빈 문자열이면 활성 문서가 사용됩니다.

`pszDocument2`

두 번째 문서를 식별하는 문자열을 지정합니다. 이 값의 형식은 pszDocument1과 같습니다.

`pszColumn1`

첫 번째 문서의 키 열을 식별하는 문자열을 지정합니다. 이 값은 열의 첫 줄이거나 콜론(:) 뒤에 1부터 시작하는 열 인덱스를 붙인 값일 수 있습니다. 예: "first\_name" 또는 ":5".

`pszColumn2`

두 번째 문서의 키 열을 식별하는 문자열을 지정합니다. 이 값의 형식은 pszColumn1과 같습니다.

`pszSelect`

출력 문서에 포함할 열을 선택하는 문자열을 지정합니다. 예: "file1.csv>column1,file2.csv>column2". 앞 열과 연결하려면 ',' 대신 '+'를, 비어 있지 않은 첫 번째 값을 사용하려면 '\|'를 사용하십시오. 열은 콜론(:) 뒤에 1부터 시작하는 인덱스를 붙인 값이나 범위로도 지정할 수 있습니다. 예: ":1>:2" 또는 "file1.csv>1-3". 빈 문자열이면 두 문서의 모든 열이 포함됩니다. NULL은 지정할 수 없습니다.

`iDocument3`

함수가 반환될 때 이 필드에 출력 문서의 0부터 시작하는 인덱스가 채워집니다.

`nLimit`

셀당 최대 분할 수를 지정합니다. 0을 지정하면 분할 수는 제한되지 않습니다. JOIN\_FLAG\_MATCH\_SPLIT\_BOTH 또는 JOIN\_FLAG\_MATCH\_SPLIT\_ONE을 지정하지 않으면 이 필드는 무시됩니다.

`pszSeparator`

셀을 분할할 때 구분 기호로 사용할 문자열을 지정합니다. JOIN\_FLAG\_MATCH\_SPLIT\_BOTH 또는 JOIN\_FLAG\_MATCH\_SPLIT\_ONE을 지정하지 않으면 이 필드는 무시됩니다.

## 버전

EmEditor Professional 버전 14.8 이상에서 지원됩니다.
