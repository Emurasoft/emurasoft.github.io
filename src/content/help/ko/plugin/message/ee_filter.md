# EE\_FILTER

지정한 문자열과 설정으로 문서를 필터링합니다. 이 메시지를 명시적으로 보내거나 [Editor\_Filter](../macro/editor_filter) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_FILTER
wParam = (WPARAM) (FILTER_INFO_EX*) pFilterInfo;
lParam = 0;
```

## 매개 변수

`pFilterInfo`

[FILTER\_INFO\_EX](../structure/filter_info_ex) 구조체에 대한 포인터입니다.

## 반환 값

반환 값은 필터와 일치하는 줄의 수입니다. 지정한 문자열이 빈 문자열이고 FLAG\_FIND\_BOOKMARKED\_ONLY, FLAG\_FIND\_UNBOOKMARKED\_ONLY, FLAG\_FIND\_MATCH\_NL, FLAG\_FIND\_WHOLE\_STRING 중 어느 것도 지정하지 않은 경우 등 남아 있는 필터가 없으면 반환 값은 -1입니다. 정규식의 구문 오류와 같은 오류가 발생한 경우에도 반환 값은 -1입니다. FLAG\_FIND\_CONTINUE를 지정하면 반환 값은 0입니다.

## 버전

EmEditor Professional 버전 14.7 이상에서 지원됩니다.
