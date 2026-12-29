# EE\_EXTRACT\_FREQUENT

자주 사용하는 문자열을 새 문서로 추출합니다. 이 메시지를 명시적으로 보내거나 [Editor\_ExtractFrequent](../macro/editor_extractfrequent) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_EXTRACT_FREQUENT
wParam = (WPARAM) (EXTRACT_FREQUENT_INFO*) pInfo;
lParam = 0;
```

## 매개 변수

`pInfo`

[EXTRACT\_FREQUENT\_INFO 구조체](../structure/extract_frequent_info)에 대한 포인터입니다.

## 반환 값

오류가 발생하면 반환 값은 음수입니다.

창 탭을 사용하도록 설정해야 합니다. 그렇지 않으면 함수가 실패합니다.

## 버전

버전 21.9 이상에서 지원됩니다.
