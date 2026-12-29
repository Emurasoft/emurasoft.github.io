# NUMBERING\_INFO

[EE\_NUMBERING 메시지](../message/ee_numbering)에서 사용됩니다.

```cpp
typedef struct _NUMBERING_INFO {
	UINT cbSize;
	UINT nFlags;
	LPCWSTR pszFirst;
	LPCWSTR pszInc;
	INT64 nMaxLines;
} NUMBERING_INFO;
```

## 필드

`cbSize`

sizeof( NUMBERING\_INFO )를 지정합니다.

`nFlags`

다음 값의 조합을 지정할 수 있습니다.

| 값 | 의미 |
| --- | --- |
| NUM\_FLAG\_CAPITAL\_LETTERS | 16진수 값을 대문자로 삽입합니다. |
| NUM\_FLAG\_SKIP\_EMPTY\_LINES | 세로 선택 모드 또는 다중 선택 모드에서 빈 줄에는 번호를 매기지 않고, 빈 줄 다음에 번호 매기기를 계속합니다. |
| NUM\_FLAG\_RESTART\_NUM\_EMPTY | 세로 선택 모드 또는 다중 선택 모드에서 빈 줄 다음에 첫 번째 값부터 번호 매기기를 다시 시작합니다. |
| NUM\_FLAG\_RESTART\_NUM\_DISCONTINUOUS | 다중 선택 모드에서 연속되지 않는 줄에서 첫 번째 값부터 번호 매기기를 다시 시작합니다. |
| NUM\_FLAG\_DECIMAL | 숫자를 10진수 표기로 삽입합니다. |
| NUM\_FLAG\_HEXADECIMAL | 숫자를 16진수 표기로 삽입합니다. |
| NUM\_FLAG\_OCTAL | 숫자를 8진수 표기로 삽입합니다. |
| NUM\_FLAG\_BINARY | 숫자를 2진수 표기로 삽입합니다. |
| NUM\_FLAG\_OTHER | 숫자 대신 문자를 삽입합니다. 이 옵션은 `pszFirst` 매개 변수에 지정한 문자부터 시작하여<br>`pszInc` 매개 변수에 지정한 유니코드 값의 증분을 사용해 연속된 문자를 삽입합니다.<br>각 줄에는 한 문자만 삽입할 수 있습니다. |

`pszFirst`

첫 줄에 삽입할 초기 값 또는 문자를 지정합니다.

`pszInc`

증분을 10진수 표기로 지정합니다. 첫 번째 줄과 두 번째 줄 사이의 값의 변화량입니다.

`nMaxLines`

줄 수를 10진수 표기로 지정합니다.

## 버전

버전 19.1 이상에서 지원됩니다.
