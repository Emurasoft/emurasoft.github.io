# 오류 코드

많은 함수가 HRESULT 값을 반환합니다. 음수 값은 오류입니다. 값을 검사하려면 `SUCCEEDED( hr )` 및 `FAILED( hr )` 매크로를 사용하십시오. E\_FAIL, E\_INVALIDARG, E\_ABORT와 같은 일반적인 Windows 값 외에 `plugin.h`에는 다음 값이 정의되어 있습니다. 대부분의 값에 대해 EmEditor가 표시하는 메시지를 표에 나타냈습니다. {{win}}

| 상수 | 값 | 의미 |
| --- | --- | --- |
| E\_DOCUMENT\_1\_NOT\_FOUND | 0xa0000001 | 첫 번째 문서가 열려 있지 않습니다. |
| E\_DOCUMENT\_2\_NOT\_FOUND | 0xa0000002 | 두 번째 문서가 열려 있지 않습니다. |
| E\_COLUMN\_1\_NOT\_FOUND | 0xa0000003 | 첫 번째 열을 찾을 수 없습니다. |
| E\_COLUMN\_2\_NOT\_FOUND | 0xa0000004 | 두 번째 열을 찾을 수 없습니다. |
| E\_SELECT\_SYNTAX | 0xa0000005 | 선택 문자열에 구문 오류가 있습니다. |
| E\_SELECT\_DOCUMENT\_NOT\_FOUND | 0xa0000006 | 선택 문자열에서 지정된 문서를 찾을 수 없습니다. |
| E\_SELECT\_COLUMN\_NOT\_FOUND | 0xa0000007 | 선택 문자열에서 지정된 열을 찾을 수 없습니다. |
| E\_DIFFERENT\_CSV\_MODE | 0xa0000008 | 두 문서의 CSV 모드가 다릅니다. |
| E\_NOT\_MDI | 0xa0000009 | 탭을 활성화하거나 이 도구의 출력 대상을 다른 것으로 선택하십시오. |
| E\_WRITE\_TEMP\_FILE | 0xa000000a | 임시 파일 쓰기 오류입니다. |
| E\_BASE64\_LENGTH | 0xa000000b | 입력 문자열의 길이는 반드시 4의 배수여야 합니다. |
| E\_BASE64\_BINARY | 0xa000000c | 인코딩된 텍스트에 NULL 문자가 포함되어 있습니다. 이진 파일로 저장됩니다. |
| E\_ABORT\_NEED\_UNDO | 0xa0000010 | 작업이 취소되었습니다. 이미 적용된 변경은 실행 취소해야 합니다. |
| E\_CANNOT\_FIND\_PLUGIN | 0xa0000011 | 플러그 인을 찾을 수 없습니다. |
| E\_NO\_SELECTION | 0xa0000012 | 선택 영역에서 작업하려면 텍스트를 선택하십시오. |
| E\_CELL\_INCLUDES\_DELIMITER | 0xa0000013 | 문서의 셀 안에서 구분 기호가 발견되었습니다. |
| E\_INCONSISTENT\_NUM\_OF\_CELLS | 0xa0000014 | 삽입하려고 하는 셀의 수가 문서 내 기존 줄 수보다 큽니다. |
| E\_FILTER\_NOT\_SUPPORTED | 0xa0000018 | 필터링된 문서에서는 이 명령이 지원되지 않습니다. |
| E\_SEL\_CONTAINS\_READONLY | 0xa0000019 | 선택 영역에 읽기 전용 머리글이 포함되어 있거나 축소 모드가 활성화되어 있습니다. |
| E\_EMPTY\_MULTI\_SEL | 0xa0000020 | 모든 다중 선택이 비어 있습니다. |
| E\_FAILED\_TO\_OPEN | 0xa0000021 | 열 수 없습니다. |
| E\_MULTI\_BYTE\_TO\_WIDE\_CHAR | 0xa0000022 | 문자열을 UTF-16 문자열로 변환하는 중 오류가 발생했습니다. |
| E\_WIDE\_CHAR\_TO\_MULTI\_BYTE | 0xa0000023 | UTF-16 문자열을 문자열로 변환하는 중 오류가 발생했습니다. |
| E\_FAILED\_TO\_MAP\_VIEW | 0xa0000024 | MapViewOfFile 함수가 오류를 반환했습니다. |
| E\_GREP\_LARGER\_THAN\_2G | 0xa0000025 | 파일에서 바꾸기의 최대 크기 2GB를 초과했습니다. 수정된 파일 열린 상태 유지 옵션을 사용해 보십시오. |
| E\_BACKUP\_COPY | 0xa0000026 | 백업 사본 생성에 실패했습니다. |
| E\_TOO\_MANY\_FILES | 0xa0000030 | 파일이 너무 많습니다. |
| E\_INSERT\_COLUMN\_REQUIREMENT | 0xa0000038 | 새 열을 추출하여 삽입하려면 CSV 문서가 활성화되어 있고 하나 이상의 열이 선택되어 있어야 합니다. 정규식 또는 번호 범위를 사용하지 않는 한 바꾸기 문자열은 비어 있어야 합니다. |
| E\_WRONG\_NUM\_FORMAT | 0xa0000039 | 잘못된 형식의 숫자/IP 주소 범위가 감지되었습니다. |
| E\_REGEX\_UNKNOWN | 0xa0000040 | 정규식 엔진에서 알 수 없는 오류가 발생했습니다. |
| E\_NOT\_SUPPORTED\_SEARCH | 0xa0000041 | 이 동작은 유사 일치 또는 개행을 포함한 문자열 찾기를 지원하지 않습니다. |
| E\_NOT\_KEEP\_OPEN | 0xa0000042 | 계속하려면 수정된 파일 열기 유지 옵션을 설정하십시오. |
| E\_EMPTY\_FIND | 0xa0000043 | 찾을 문자열이 비어 있습니다. |
| E\_INCONSISTENT\_COLUMNS | 0xa0000044 | 일관되지 않은 열 수가 감지되었습니다. |
| E\_V8\_CASE\_INSENSITIVE | 0xa0000045 | V8 JavaScript는 모든 속성과 메서드의 대/소문자를 구분하지만 매크로의 일부가 잘못 작성되었습니다(부분적으로 검사됨). 전체 매크로를 올바른 대/소문자로 다시 작성하십시오. |
| E\_V8\_NESTING\_ERROR | 0xa0000046 | V8 중첩 오류가 발생했습니다. |
| E\_UNFIT\_STRING\_FOUND | 0xa0000047 | 일부 문자열이 열 너비를 초과합니다. |
| E\_EMBEDDED\_NEWLINES | 0xa0000048 | 포함된 개행 문자가 감지되었습니다. |
| E\_NULL\_FOUND | 0xa0000050 | 파일에 Null 문자(00H)가 포함되어 있습니다. |
| E\_AI\_DISALLOWED | 0xa0000051 | AI 매크로를 포함한 "fetch" 함수의 사용이 관리자에 의해 금지되었거나 ChatAI 플러그 인이 설치되지 않았습니다. |
| S\_MATCHED | 0x20000001 | 두 문서가 동일합니다. |
| S\_MATCHED\_IGNORED | 0x20000002 | 설정에서 무시하는 차이를 제외하면 두 문서가 동일합니다. |
| S\_DIFF | 0x20000003 | 두 문서가 다릅니다. |
| S\_BINARY\_FILE | 0x20000004 | 이 파일은 이진 파일이므로 건너뜁니다. |
| S\_SKIPPED\_IGNORED | 0x20000005 | 파일이나 폴더의 이름이 지정된 문자열과 일치하기 때문에 이 파일은 건너뜁니다. |

## 참조

- [플러그 인이 작동하지 않으면 (튜토리얼)](../tutorial/troubleshoot)
- [Editor\_Join](../macro/editor_join)
