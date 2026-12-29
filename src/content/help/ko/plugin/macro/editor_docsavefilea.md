# Editor\_DocSaveFileA

지정한 문서의 텍스트를 지정한 파일에 저장합니다. 파일 이름은 ANSI 문자열로 지정합니다. 이 인라인 함수를 사용하거나 [EE\_SAVE\_FILEA](../message/ee_save_filea) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
BOOL Editor_DocSaveFileA( HWND hwnd, int iDoc, BOOL bReplace, LPSTR szFileName );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`iDoc`

대상 문서가 있는 탭의 0부터 시작하는 인덱스를 지정합니다. 탭의 분할 창에 두 문서가 있으면 활성 문서가 대상이 됩니다. -1을 지정하면 현재 활성 문서가 대상이 됩니다.

`bReplace`

텍스트를 지정한 이름으로 저장하려면 TRUE를 지정합니다. 이 경우 EmEditor가 보유한 파일 이름과 EmEditor 창에 표시되는 제목이 변경됩니다. 텍스트의 복사본을 저장하려면 FALSE를 지정합니다. 이 경우 EmEditor가 보유한 파일 이름은 변경되지 않습니다.

`szFileName`

전체 경로 파일 이름을 바이트 문자열로 지정합니다. 이 매개 변수가 NULL이면 **다른 이름으로 저장** 대화 상자를 표시하여 사용자에게 파일 이름을 묻습니다.

## 반환 값

성공하면 반환 값은 0이 아닌 값입니다. 성공하지 못하면 반환 값은 0입니다.

## 버전

EmEditor Professional 버전 5.00 이상에서 지원됩니다.
