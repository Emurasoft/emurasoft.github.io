# FILTER\_INFO

[EE\_FILTER](../message/ee_filter) 메시지에서 사용됩니다. 이 구조체는 더 이상 사용되지 않습니다. 새 플러그 인은 대신 [FILTER\_INFO\_EX](filter_info_ex) 구조체를 사용해야 합니다.

```cpp
typedef struct _FILTER_INFO {
	UINT cbSize;
	UINT flags;
	int iColumn;
	LPCWSTR pszFilter;
	INT_PTR xBegin;
	INT_PTR xEnd;
} FILTER_INFO;
```

## 필드

`cbSize`

이 구조체의 크기 sizeof( FILTER\_INFO )를 지정합니다.

`flags`

다음 값의 조합을 지정합니다.

| 값 | 의미 |
| --- | --- |
| FLAG\_FIND\_CASE | 대/소문자를 구분합니다. |
| FLAG\_FIND\_CONTINUE | 다음에 호출되는 EE\_FILTER 메시지가 필터를 지우지 않도록 지정합니다. 이 메시지가 호출된 직후에는 이 필터가 적용되지 않습니다. 이 플래그는 여러 수준의 필터를 만들 때 사용합니다. FLAG\_FIND\_KEEP\_PREVIOUS 플래그와 비슷하지만, 메시지가 호출될 때마다 실제 필터가 적용되지 않으므로 필터 수준이 여러 개인 경우 이 방법이 더 빠르게 작동합니다. |
| FLAG\_FIND\_ESCAPE | 이스케이프 시퀀스를 사용합니다. |
| FLAG\_FIND\_KEEP\_PREVIOUS | EE\_FILTER 메시지가 새 필터를 적용하기 전에 기존 필터를 지우지 않도록 지정합니다. 이 플래그는 여러 수준의 필터를 만들 때 사용합니다. |
| FLAG\_FIND\_LOGICAL\_OR | 필터 수준이 여러 개인 경우 이전 수준과의 논리합(논리 OR)을 지정합니다. 버전 15.0 이상에서 지원됩니다. |
| FLAG\_FIND\_NEGATIVE | 지정한 문자열과 일치하는 줄을 제외합니다. |
| FLAG\_FIND\_ONLY\_WORD | 단어 단위로만 검색합니다. |
| FLAG\_FIND\_REG\_EXP | 정규식을 사용합니다. |
| FLAG\_FIND\_REMOVE\_LAST | 마지막으로 추가된 필터 수준을 제거합니다. 버전 14.8 이상에서 지원됩니다. |

`iColumn`

검색할 텍스트의 0부터 시작하는 열 인덱스를 지정합니다. 줄 전체를 검색하려면 -1을, 텍스트의 시작과 끝을 문자 단위로 `xBegin`과 `xEnd`에 지정하려면 -2를 지정합니다.

`pszFilter`

검색할 문자열을 지정합니다.

`xBegin`

각 줄에서 검색할 텍스트의 첫 번째 문자의 0부터 시작하는 인덱스(논리 문자 단위)를 지정합니다. 줄의 마지막 문자들을 검색하려면 -1을 지정하고, 그 문자 수를 `xEnd`로 지정합니다. 이 필드를 사용하려면 `iColumn`이 -2여야 합니다.

`xEnd`

각 줄에서 검색할 텍스트 바로 뒤에 있는 문자의 0부터 시작하는 인덱스(논리 문자 단위)를 지정합니다. 줄의 나머지 전체를 검색하려면 -1을 지정합니다. 이 필드를 사용하려면 `iColumn`이 -2여야 합니다.

## 버전

EmEditor Professional 버전 14.7 이상에서 지원됩니다.
