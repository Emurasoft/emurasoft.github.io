# EE\_FIND\_IN\_FILESA

지정한 경로의 여러 파일에서 ANSI 문자열을 검색합니다. 검색된 파일 목록은 현재 창에 표시됩니다. 현재 문서가 수정된 경우 현재 파일의 변경 내용을 저장할지 묻는 메시지 상자가 표시됩니다. 이 메시지를 명시적으로 보내거나 [Editor\_FindInFilesA](../macro/editor_findinfilesa) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_FIND_IN_FILESA
wParam = 0;
lParam = (LPARAM) (GREP_INFOA*) pGrepInfo;
```

## 매개 변수

`pGrepInfo`

[GREP\_INFOA 구조체](../structure/grep_infoa)에 대한 포인터를 지정합니다.

## 반환 값

성공하면 TRUE를 반환하고, 사용자가 중단하거나 오류가 발생하면 FALSE를 반환합니다.

## 버전

EmEditor Professional 버전 4.02 이상에서 지원됩니다.
