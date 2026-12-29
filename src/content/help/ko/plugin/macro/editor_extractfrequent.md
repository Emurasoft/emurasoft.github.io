# Editor\_ExtractFrequent

자주 사용하는 문자열을 새 문서로 추출합니다. 이 인라인 함수를 사용하거나 [EE\_EXTRACT\_FREQUENT](../message/ee_extract_frequent) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
LRESULT Editor_ExtractFrequent( HWND hwnd, UINT nType, UINT nNumOfLines, UINT iCsvFormat, UINT64 nFlags, LPCWSTR pszIgnore );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nType`

다음 값 중 하나를 지정합니다.

| 값 | 의미 |
| --- | --- |
| FREQ\_TYPE\_LINES | 자주 나오는 줄의 목록을 만듭니다. |
| FREQ\_TYPE\_WORDS | 자주 나오는 단어의 목록을 만듭니다. 단어는 영숫자가 아닌 문자로 둘러싸인 문자열이며, 영숫자로 취급할 문자는 **사용자 지정** 대화 상자의 [**편집** 페이지](../../dlg/customize/edit/index)에 있는 **다음 문자를 영숫자로 처리** 텍스트 상자에서 사용자 지정할 수 있습니다. |
| FREQ\_TYPE\_CELLS | 자주 나오는 셀의 목록을 만듭니다. |
| FREQ\_TYPE\_IPV4 | 자주 나오는 IPv4 주소의 목록을 만듭니다. |
| FREQ\_TYPE\_IPV6 | 자주 나오는 IPv6 주소의 목록을 만듭니다. |
| FREQ\_TYPE\_URI | 자주 나오는 URI의 목록을 만듭니다. 버전 24.0 이상에서 지원됩니다. |
| FREQ\_TYPE\_EMAIL | 자주 나오는 전자 메일 주소의 목록을 만듭니다. 버전 24.0 이상에서 지원됩니다. |

`nNumOfLines`

추출할 문자열의 최대 개수를 지정합니다. 같은 빈도로 감지된 여러 문자열을 모두 포함하기 위해 실제 출력이 이 개수를 넘을 수 있습니다. 0이면 **자주 사용하는 문자열 추출** 대화 상자에서 마지막으로 지정한 개수가 사용됩니다.

`iCsvFormat`

표시할 CSV 형식의 1부터 시작하는 인덱스를 지정합니다. 0이면 **자주 사용하는 문자열 추출** 대화 상자에서 마지막으로 선택한 형식이 사용됩니다.

`nFlags`

다음 값의 조합을 지정합니다.

| 값 | 의미 |
| --- | --- |
| FLAG\_FIND\_CASE | 대/소문자를 구분합니다. |
| FLAG\_FIND\_OPEN\_DOC | 같은 프레임 창에서 열려 있는 모든 문서를 검색합니다. |
| FLAG\_FIND\_SEL\_ONLY | 선택 영역에서만 검색합니다. FLAG\_FIND\_OPEN\_DOC과 함께 지정하면 무시됩니다. |

`pszIgnore`

자주 사용하는 문자열을 셀 때 무시할 문자열을 지정합니다. 여러 문자열은 개행 문자(\\n)로 구분해야 합니다. 이 값은 NULL일 수 있습니다.

## 반환 값

오류가 발생하면 반환 값은 음수입니다.

창 탭을 사용하도록 설정해야 합니다. 그렇지 않으면 함수가 실패합니다.

## 예시

다음 예시는 가장 자주 나오는 단어 10개를 새 문서에 표시합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_ExtractFrequent( hwndView, FREQ_TYPE_WORDS, 10, 0, 0, L"" );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

EmEditor Professional 버전 21.9 이상에서 지원됩니다.
