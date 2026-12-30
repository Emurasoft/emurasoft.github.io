# EE\_FIND\_REPLACE

문자열을 검색하거나 바꿉니다. 이 메시지를 명시적으로 보내거나 [Editor\_FindReplace](../macro/editor_findreplace) 또는 [Editor\_BatchFindReplace](../macro/editor_batchfindreplace) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_FIND_REPLACE
wParam = (WPARAM) (BATCH_INFO*) pBatchInfo;
lParam = (LPARAM) (FIND_REPLACE_INFO*) pFindReplaceInfo;
```

## 매개 변수

`pBatchInfo`

[BATCH\_INFO 구조체](../structure/batch_info)에 대한 포인터입니다. 일괄 검색을 지정하지 않으면 이 매개 변수는 NULL일 수 있습니다.

`pFindReplaceInfo`

[FIND\_REPLACE\_INFO 구조체](../structure/find_replace_info)에 대한 포인터입니다. pBatchInfo가 NULL이 아니면 이 매개 변수로 FIND\_REPLACE\_INFO 구조체의 배열을 지정할 수 있습니다.

## 반환 값

검색한 문자열을 찾으면 S\_OK를, 찾지 못하면 S\_FALSE를 반환합니다. 다만 FLAG\_REPLACE\_ALL, FLAG\_FIND\_COUNT, FLAG\_FIND\_SELECT\_ALL, FLAG\_FIND\_BOOKMARK 또는 FLAG\_FIND\_EXTRACT를 지정하면 문자열을 찾지 못해도 S\_OK를 반환합니다. 이 경우에는 일치 항목 수를 확인하십시오. 오류가 발생하면 반환 값은 음수 값입니다. 음수 값에는 사용자가 검색을 취소한 경우의 E\_ABORT와 심각한 오류가 발생한 경우의 E\_FAIL이 있습니다. 구조체의 `cbSize` 멤버가 올바르지 않거나 FLAG\_REPLACE\_ALL 없이 일괄 바꾸기를 지정한 경우에도 E\_FAIL을 반환합니다. 지정한 플래그를 함께 사용할 수 없으면 E\_INVALIDARG를 반환합니다. FLAG\_FIND\_SELECT\_ALL을 지정했는데 다중 선택을 사용하지 않도록 설정되어 있는 경우에도 E\_INVALIDARG를 반환합니다. FLAG\_FIND\_SEL\_ONLY를 지정했는데 아무것도 선택되지 않은 경우에는 E\_NO\_SELECTION을 반환합니다. 빠른 보기 모드에서 바꿀 문자열을 지정한 경우, 편집을 사용하도록 설정하지 않으면 반환 값은 E\_NOTIMPL입니다. FLAG\_FIND\_INSERT\_COLUMN, FLAG\_FIND\_NUMBER\_RANGE, FLAG\_FIND\_FUZZY 또는 FLAG\_FIND\_LINK\_FILE을 지정한 경우에도 E\_NOTIMPL을 반환합니다.

## 버전

버전 15.7 이상에서 지원됩니다.
