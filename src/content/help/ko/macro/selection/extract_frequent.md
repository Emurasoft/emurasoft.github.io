# ExtractFrequent 메서드 (Selection 개체)

자주 사용되는 문자열을 새 문서로 추출합니다.

### \[JavaScript\]

```javascript
document.selection.ExtractFrequent( nType, nFlags, nCsvFormat, nNumOfLines, sIgnore );
```

### \[VBScript\]

```vbscript
document.selection.ExtractFrequent nType, nFlags, nCsvFormat, nNumOfLines, sIgnore
```

## 매개 변수

`nType`

다음 값 중 하나를 지정합니다. 생략하면 eeFreqTypeLines가 사용됩니다.

| 값 | 의미 |
| --- | --- |
| eeFreqTypeLines | 빈도가 높은 줄의 목록을 만듭니다. |
| eeFreqTypeWords | 빈도가 높은 단어의 목록을 만듭니다. 단어는 영숫자가 아닌 문자로 둘러싸인 문자열이며, **사용자 지정** 대화 상자의 [**편집** 페이지](../../dlg/customize/edit/index)에 있는 **다음 문자를 영숫자로 취급** 텍스트 상자에서 사용자 지정할 수 있습니다. |
| eeFreqTypeCells | 빈도가 높은 셀의 목록을 만듭니다. |
| eeFreqTypeIPv4 | 빈도가 높은 IPv4 주소의 목록을 만듭니다. |
| eeFreqTypeIPv6 | 빈도가 높은 IPv6 주소의 목록을 만듭니다. |
| eeFreqTypeUri | 빈도가 높은 URI의 목록을 만듭니다. |
| eeFreqTypeEmail | 빈도가 높은 이메일 주소의 목록을 만듭니다. |

`nNumOfLines`

추출할 문자열의 최대 수를 지정합니다. 같은 빈도로 감지된 여러 문자열을 모두 포함하기 위해 실제 출력이 이 수를 초과할 수 있습니다. 생략하면 기본값이 사용됩니다.

`nCsvFormat`

표시할 CSV 형식을 지정합니다. 생략하면 **자주 사용하는 문자열 추출** 대화 상자에서 마지막으로 선택한 CSV 형식이 사용됩니다.

`nFlags`

다음 값의 조합을 지정합니다. 생략하면 0이 사용됩니다.

| 값 | 의미 |
| --- | --- |
| eeFindReplaceCase | 대/소문자를 구분합니다. |
| eeFindReplaceOpenDoc | 같은 프레임 창에 열려 있는 모든 문서를 검색합니다. |
| eeFindReplaceSelOnly | 선택 영역에서만 검색합니다. |

`sIgnore`

빈도가 높은 문자열을 셀 때 무시할 문자열을 지정합니다. 여러 문자열은 줄 바꿈 문자(\\n)로 구분해야 합니다. 생략하면 빈 문자열이 사용됩니다.

## 참고

창 탭이 사용으로 설정되어 있어야 합니다.

## 버전

EmEditor Professional 버전 21.9 이상에서 지원됩니다.
