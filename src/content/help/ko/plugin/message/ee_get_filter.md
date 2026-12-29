# EE\_GET\_FILTER

현재 문서의 필터 문자열과 설정을 가져옵니다. 이 메시지를 명시적으로 보내거나 [Editor\_GetFilter](../macro/editor_getfilter) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_GET_FILTER
wParam = (WPARAM) (FILTER_INFO_EX*) pFilterInfo;
lParam = (LPARAM)(int)iFilter;
```

## 매개 변수

`pFilterInfo`

[FILTER\_INFO\_EX](../structure/filter_info_ex) 구조체에 대한 포인터입니다. `cbSize` 멤버는 `sizeof(FILTER_INFO_EX)`로 설정해야 합니다.

`iFilter`

문자열과 설정을 가져올 필터의 인덱스를 지정합니다. 필터의 개수를 가져오려면 -1을 지정합니다.

## 반환 값

iFilter가 0 이상이고 메시지가 성공하면 반환 값은 TRUE입니다. iFilter가 -1이면 반환 값은 필터의 개수입니다. 이 개수에는 적용되지 않은 필터도 포함됩니다. 예를 들어 필터를 중단한 후 문자열이 필터 도구 모음에 남아 있는 필터입니다. `cbSize` 멤버가 올바르지 않거나 필터 도구 모음이 만들어지지 않았으면 반환 값은 0입니다.

## 버전

EmEditor Professional 버전 16.0 이상에서 지원됩니다.
