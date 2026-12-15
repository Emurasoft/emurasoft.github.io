# Editor\_LoadFileW

지정한 파일을 EmEditor로 불러옵니다. 파일 이름은 유니코드 문자열로 지정합니다. 이 인라인 함수를 사용하거나 [EE\_LOAD\_FILEW](../message/ee_load_filew) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
BOOL Editor_LoadFileW( HWND hwnd, LOAD_FILE_INFO_EX* pLoadFileInfo, LPCWSTR szFileName
);
BOOL Editor_LoadFileW( HWND hwnd, LOAD_FILE_INFO_EX_V2* pLoadFileInfo, LPCWSTR szFileName
);
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pLoadFileInfo`

[LOAD\_FILE\_INFO\_EX 또는 LOAD\_FILE\_INFO\_EX\_V2](../structure/load_file_info) 구조체에 대한 포인터입니다. 초기 커서 위치를 지정하려면 LOAD\_FILE\_INFO\_EX\_V2를 사용합니다. 이 매개 변수가 NULL이면 Editor\_LoadFileW는 속성에 미리 정의된 방법으로 파일을 엽니다.

`szFileName`

전체 경로 파일 이름을 지정합니다. 존재하지 않는 파일을 지정하면 Editor\_LoadFileW는 실패합니다.

## 반환 값

명령이 성공하면 반환 값은 0이 아닌 값입니다. 명령이 성공하지 못하면 반환 값은 0입니다.
