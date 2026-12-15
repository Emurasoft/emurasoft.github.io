# EE\_LOAD\_FILEW

지정한 파일을 EmEditor로 불러옵니다. 파일 이름은 유니코드 문자열로 지정합니다. 이 메시지를 명시적으로 보내거나 [Editor\_LoadFileW](../macro/editor_loadfilew) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_LOAD_FILEW
wParam = (WPARAM) (LOAD_FILE_INFO_EX*) pLoadFileInfo;
lParam = (LPARAM) (LPCWSTR) szFileName;
```

## 매개 변수

`pLoadFileInfo`

[LOAD\_FILE\_INFO\_EX 또는 LOAD\_FILE\_INFO\_EX\_V2](../structure/load_file_info) 구조체에 대한 포인터입니다. LOAD\_FILE\_INFO\_EX\_V2는 초기 커서 위치도 지정합니다. 이 매개 변수가 NULL이면 EE\_LOAD\_FILEW는 속성에 미리 정의된 방법으로 파일을 엽니다. `cbSize` 멤버는 sizeof(LOAD\_FILE\_INFO\_EX) 이상이어야 하며, 이보다 작으면 파일을 열지 않고 반환 값은 0입니다.

`szFileName`

전체 경로 파일 이름을 지정합니다. 존재하지 않는 파일을 지정하면 EE\_LOAD\_FILEW는 실패합니다.

## 반환 값

파일을 성공적으로 열면 반환 값은 0이 아닌 값입니다. 파일을 열 수 없으면 반환 값은 0입니다.
