# EE\_QUERY\_STRING\_EX

지정한 명령과 연결된 문자열을 조회합니다. 이 메시지는 MAX\_PATH 문자를 넘는 긴 파일 경로를 지원합니다. 이 메시지를 명시적으로 보내거나 [Editor\_QueryStringEx](../macro/editor_querystringex) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_QUERY_STRING_EX
wParam = 0;
lParam = (LPARAM) (QUERY_STRING_INFO*) pInfo;
```

## 매개 변수

`pInfo`

[`QUERY_STRING_INFO` 구조체](../structure/query_string_info)에 대한 포인터를 지정합니다.

## 반환 값

성공하면 반환 값은 S\_OK입니다. 그렇지 않으면 반환 값은 음수 값입니다.

## 버전

EmEditor Professional 버전 20.6 이상에서 지원됩니다.
