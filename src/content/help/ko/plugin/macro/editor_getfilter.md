# Editor\_GetFilter

현재 문서의 필터 문자열과 설정을 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_FILTER](../message/ee_get_filter) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
int Editor_GetFilter( HWND hwnd, int iFilter, LPWSTR pszFilter, UINT cchFilter, int* piColumn, DWORD64* pnFlags, INT_PTR* pxBegin, INT_PTR* pxEnd );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`iFilter`

가져올 필터 수준의 0부터 시작하는 인덱스를 지정합니다. -1을 지정하면 함수는 필터의 개수를 반환하며, 다른 매개 변수는 사용되지 않습니다.

`pszFilter`

필터 문자열을 받을 버퍼를 지정합니다.

`cchFilter`

필터 문자열을 받을 버퍼의 크기를 문자 단위로 지정합니다.

`piColumn`

필터가 적용되는 텍스트의 열 인덱스를 받을 정수에 대한 포인터를 지정합니다. 필터에서 줄 전체를 검색하는 경우 이 인덱스는 -1이 됩니다.

`pnFlags`

플래그를 받을 64비트 정수에 대한 포인터를 지정합니다. 가져온 플래그는 다음 값의 조합일 수 있습니다.

|     |     |
| --- | --- |
| FLAG\_FIND\_CASE | 대/소문자를 구분합니다. |
| FLAG\_FIND\_ESCAPE | 이스케이프 시퀀스를 사용합니다. |
| FLAG\_FIND\_LOGICAL\_OR | 필터 수준이 여러 개인 경우 이전 수준과의 논리합(논리 OR)을 지정합니다. |
| FLAG\_FIND\_NEGATIVE | 필터 도구 모음을 표시하고 지정한 문자열과 일치하는 줄을 제외합니다. |
| FLAG\_FIND\_ONLY\_WORD | 단어 단위로만 검색합니다. |
| FLAG\_FIND\_REG\_EXP | 정규식을 사용합니다. |

`pxBegin`

검색할 텍스트의 시작 열 인덱스(논리 문자 단위)를 받을 정수에 대한 포인터를 지정합니다. 텍스트의 끝 부분을 세어 `xEnd`로 지정한 경우 이 값은 -1일 수 있습니다.

`pxEnd`

검색할 텍스트의 끝 열 인덱스(논리 문자 단위)를 받을 정수에 대한 포인터를 지정합니다. 나머지 텍스트를 모두 검색하는 경우 이 값은 -1일 수 있습니다.

## 반환 값

iFilter가 0 이상이고 메시지가 성공하면 반환 값은 TRUE입니다. iFilter가 -1이면 반환 값은 필터의 개수입니다. 필터 도구 모음이 만들어지지 않았으면 반환 값은 0입니다.

## 버전

EmEditor Professional 버전 16.0 이상에서 지원됩니다.
