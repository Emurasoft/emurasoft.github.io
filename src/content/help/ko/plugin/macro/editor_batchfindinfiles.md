# Editor\_BatchFindInFiles

지정한 위치의 여러 파일에서 여러 문자열을 검색합니다. 검색된 파일 목록은 현재 창에 표시됩니다. 현재 문서가 수정된 경우 현재 파일의 변경 내용을 저장할지 묻는 메시지가 표시됩니다. 이 인라인 함수를 사용하거나 [EE\_FIND\_IN\_FILESW](../message/ee_find_in_filesw) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
BOOL Editor_BatchFindInFiles( HWND hwnd, FIND_REPLACE_INFO* pBatchArray, BATCH_GREP_INFO* pBatchGrepInfo );
```

이 인라인 함수는 plugin.h를 포함하기 전에 `EE_STRICT`를 정의한 경우에만 사용할 수 있습니다.

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pBatchArray`

[FIND\_REPLACE\_INFO 구조체](../structure/find_replace_info) 배열에 대한 포인터를 지정합니다.

`pBatchGrepInfo`

[BATCH\_GREP\_INFO 구조체](../structure/batch_grep_info)에 대한 포인터를 지정합니다.

## 반환 값

사용자가 중단하면 FALSE를 반환하고, 그렇지 않으면 TRUE를 반환합니다.

## 버전

EmEditor Professional 버전 20.0 이상에서 지원됩니다.
