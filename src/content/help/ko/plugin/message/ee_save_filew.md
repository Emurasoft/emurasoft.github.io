# EE\_SAVE\_FILEW

텍스트를 지정한 파일에 저장합니다. 파일 이름은 유니코드 문자열로 지정합니다. 이 메시지를 명시적으로 보내거나 [Editor\_SaveFileW](../macro/editor_savefilew) 인라인 함수 또는 [Editor\_DocSaveFileW](../macro/editor_docsavefilew) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_SAVE_FILEW
wParam = MAKEWPARAM( bReplace, (iDoc)+1 );
lParam = (LPARAM) (LPWSTR) szFileName;
```

## 매개 변수

`iDoc`

대상 문서가 있는 탭의 인덱스를 지정합니다. 탭의 분할 창에 두 문서가 있으면 활성 문서가 대상이 됩니다. wParam의 상위 워드에 1부터 시작하는 인덱스를 지정해야 합니다. wParam의 상위 워드에 0을 지정하면 현재 활성 문서가 대상이 됩니다.

`bReplace`

텍스트를 지정한 이름으로 저장하고 EmEditor가 가진 파일 이름과 EmEditor 창에 표시되는 제목을 변경하려면 TRUE를 지정합니다. 텍스트의 복사본을 저장하고 EmEditor가 가진 파일 이름을 변경하지 않으려면 FALSE를 지정합니다.

`szFileName`

전체 경로 파일 이름을 지정합니다. 이 매개 변수가 NULL이면 **다른 이름으로 저장** 대화 상자에서 사용자에게 파일 이름을 묻습니다.

## 반환 값

성공하면 반환 값은 0이 아닌 값입니다. 성공하지 못하면 반환 값은 0입니다.
