# EE\_COMPARE

두 문서를 비교합니다. 이 메시지를 명시적으로 보내거나 [Editor\_Compare](../macro/editor_compare) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_COMPARE
wParam = (WPARAM) (COMPARE_INFO*) pCompareInfo;
lParam = 0;
```

## 매개 변수

`pCompareInfo`

[COMPARE\_INFO](../structure/compare_info) 구조체에 대한 포인터입니다.

## 반환 값

반환 값은 다음 값 중 하나일 수 있습니다. 오류가 발생하면 반환 값은 음수 값입니다.

| 값 | 의미 |
| --- | --- |
| E\_DOCUMENT\_1\_NOT\_FOUND | 첫 번째 문서를 찾을 수 없습니다. |
| E\_DOCUMENT\_2\_NOT\_FOUND | 두 번째 문서를 찾을 수 없습니다. |
| E\_FAIL | 지정되지 않은 오류입니다. |
| E\_NOT\_MDI | 탭을 사용하도록 설정해야 합니다. |
| E\_ABORT | 사용자가 중단했습니다. |
| E\_INVALIDARG | 플래그의 조합이 올바르지 않습니다. |
| S\_OK | 비교가 재설정되었거나(COMPARE\_RESET), 문서가 비교 없이 표시되었습니다(COMPARE\_SYNC\_SCROLL\_ONLY 또는 COMPARE\_SPLIT\_VIEW\_ONLY). |
| S\_DIFF | 두 문서가 동일하지 않습니다. |
| E\_DIFF | 두 문서가 동일하지 않습니다. COMPARE\_QUICK을 지정했는데 줄 수가 다르면 S\_DIFF 대신 이 음수 값이 반환됩니다. |
| S\_MATCHED | 두 문서가 동일합니다. |
| S\_MATCHED\_IGNORED | 무시한 부분을 제외하면 두 문서가 동일합니다. |

## 버전

EmEditor Professional 버전 17.7 이상에서 지원됩니다.
