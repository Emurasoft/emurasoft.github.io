# Editor\_LoadFileA

지정한 파일을 EmEditor로 불러옵니다. 파일 이름은 ANSI 문자열로 지정합니다. 이 인라인 함수를 사용하거나 [EE\_LOAD\_FILEA](../message/ee_load_filea) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
BOOL Editor_LoadFileA( HWND hwnd, LOAD_FILE_INFO_EX* plfi, LPCSTR szFileName );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`plfi`

[LOAD\_FILE\_INFO\_EX](../structure/load_file_info) 구조체에 대한 포인터입니다. 이 매개 변수가 NULL이면 Editor\_LoadFileA는 구성의 설정을 사용하며, 파일이 활성 문서를 대체합니다.

`szFileName`

전체 경로 파일 이름을 바이트 문자열로 지정합니다. 파일이 존재하지 않으면 EmEditor가 이 이름으로 빈 파일을 만듭니다. `plfi`가 NULL이 아니면 EmEditor가 먼저 사용자에게 묻고, 사용자가 취소하면 Editor\_LoadFileA는 실패합니다. 이를 원하지 않으면 먼저 파일이 존재하는지 확인하십시오.

## 반환 값

파일을 성공적으로 열면 반환 값은 0이 아닌 값입니다. 파일을 열 수 없으면 반환 값은 0입니다.

`plfi`가 NULL이고 파일이 이미 열려 있으면 EmEditor가 해당 문서를 활성화하지만 반환 값은 0입니다.
