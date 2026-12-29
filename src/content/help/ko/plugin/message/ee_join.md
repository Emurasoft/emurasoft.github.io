# EE\_JOIN

키 열을 지정하여 JOIN 연산과 비슷한 방법으로 두 CSV 문서를 결합하고 새 문서를 만듭니다. 이 메시지를 명시적으로 보내거나 [Editor\_Join](../macro/editor_join) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_JOIN
wParam = (WPARAM) (JOIN_INFO*) pJoinInfo;
lParam = 0;
```

## 매개 변수

`pJoinInfo`

[JOIN\_INFO](../structure/join_info) 구조체에 대한 포인터입니다.

## 반환 값

반환 값은 새 문서의 줄 수입니다. 오류가 발생하면 반환 값은 음수 값이며, 다음 값 중 하나일 수 있습니다:

| 값 | 의미 |
| --- | --- |
| E\_DOCUMENT\_1\_NOT\_FOUND | 첫 번째 문서를 찾을 수 없습니다. |
| E\_DOCUMENT\_2\_NOT\_FOUND | 두 번째 문서를 찾을 수 없습니다. |
| E\_COLUMN\_1\_NOT\_FOUND | 첫 번째 열을 찾을 수 없습니다. |
| E\_COLUMN\_2\_NOT\_FOUND | 두 번째 열을 찾을 수 없습니다. |
| E\_SELECT\_SYNTAX | 선택 문자열에 구문 오류가 있습니다. |
| E\_SELECT\_DOCUMENT\_NOT\_FOUND | 선택 문자열에 지정한 문서를 찾을 수 없습니다. |
| E\_SELECT\_COLUMN\_NOT\_FOUND | 선택 문자열에 지정한 열을 찾을 수 없습니다. |
| E\_DIFFERENT\_CSV\_MODE | CSV 모드가 다릅니다. |
| E\_NOT\_MDI | 탭을 사용하도록 설정해야 합니다. |
| E\_FILTER\_NOT\_SUPPORTED | 문서 중 하나에 필터가 적용되어 있습니다. |
| E\_INVALIDARG | 플래그의 조합이 올바르지 않습니다. |
| E\_WRITE\_TEMP\_FILE | 임시 파일 쓰기 오류입니다. |
| E\_ABORT | 사용자가 중단했습니다. |
| E\_FAIL | 지정되지 않은 오류입니다. |

## 버전

EmEditor Professional 버전 14.8 이상에서 지원됩니다.
