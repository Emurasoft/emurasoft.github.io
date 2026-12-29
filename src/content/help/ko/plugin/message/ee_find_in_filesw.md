# EE\_FIND\_IN\_FILESW

지정한 경로의 여러 파일에서 유니코드 문자열을 검색합니다. 검색된 파일 목록은 현재 창에 표시됩니다. 현재 문서가 수정된 경우 현재 파일의 변경 내용을 저장할지 묻는 메시지 상자가 표시됩니다. 이 메시지를 명시적으로 보내거나 [Editor\_FindInFiles](../macro/editor_findinfiles), [Editor\_FindInFilesW](../macro/editor_findinfilesw) 또는 [Editor\_BatchFindInFiles](../macro/editor_batchfindinfiles) 인라인 함수를 사용할 수 있습니다.

FLAG\_FIND\_OUTPUT, FLAG\_FIND\_OPEN\_DIRECT 또는 FLAG\_FIND\_OPEN\_FILTER를 지정하면 현재 문서는 변경되지 않습니다.

```cpp
EE_FIND_IN_FILESW
wParam = 0;
lParam = (LPARAM) (GREP_INFO_EX*) pGrepInfo;
```

또는

```cpp
EE_FIND_IN_FILESW
wParam = (WPARAM) (BATCH_GREP_INFO*) pBatchGrepInfo;
lParam = (LPARAM) (FIND_REPLACE_INFO*) pBatchArray;
```

## 매개 변수

`pGrepInfo`

일괄 검색을 지정하지 않은 경우 이 매개 변수는 [GREP\_INFO\_EX 구조체](../structure/grep_info_ex) 또는 [GREP\_INFOW 구조체](../structure/grep_infow)에 대한 포인터를 지정합니다. 새 플러그 인에서는 [GREP\_INFO\_EX 구조체](../structure/grep_info_ex)를 사용해야 합니다.

`pBatchGrepInfo`

일괄 검색을 지정한 경우 이 매개 변수는 [BATCH\_GREP\_INFO 구조체](../structure/batch_grep_info)에 대한 포인터를 지정합니다.

`pBatchArray`

일괄 검색을 지정한 경우 이 매개 변수는 [FIND\_REPLACE\_INFO 구조체](../structure/find_replace_info) 배열에 대한 포인터를 지정합니다.

## 반환 값

성공하면 TRUE를 반환하고, 사용자가 중단하거나 오류가 발생하면 FALSE를 반환합니다.

## 버전

EmEditor Professional 버전 4.02 이상에서 지원됩니다.
