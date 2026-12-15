# Editor\_EditTemp

임시 텍스트를 새 문서로 만듭니다. 이 인라인 함수를 사용하거나 [EE\_EDIT\_TEMP](../message/ee_edit_temp) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
UINT Editor_EditTemp( HWND hwnd, LPCWSTR pszTempText, LPCWSTR pszTitle, LPCWSTR pszIconPath, LPCWSTR pszConfig, UINT nEncoding, const POINT_PTR* pptInitialCaret = NULL, UINT nFlags = 0 );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pszTempText`

새 문서로 열 메모리상의 임시 텍스트를 지정합니다.

`pszTitle`

새 문서의 제목을 지정합니다.

`pszIconPath`

새 문서에 사용할 아이콘의 경로와 파일 이름을 지정합니다.

`pszConfig`

새 문서가 사용할 구성의 이름을 지정합니다.

`nEncoding`

파일의 인코딩을 지정합니다. 인코딩 상수는 ["EmEditor 매크로 참조: 인코딩 상수"](../../macro/const/const_encoding)에 나열되어 있습니다.

`pptInitialCaret`

초기 커서 위치를 지정합니다.

`nFlags`

다음 값 중 하나를 지정합니다.

|     |     |
| --- | --- |
| TEMP\_INFO\_OPEN | 임시 텍스트를 엽니다. |
| TEMP\_INFO\_NO\_ID | ID를 설정하지 않고 임시 텍스트를 엽니다. 이 플래그로 연 문서는 사용자가 **파일** 메뉴에서 **다른 이름으로 저장**을 선택하면 파일로 저장할 수 있습니다. |

## 반환 값

반환 값은 새 문서의 ID입니다.

## 버전

EmEditor 버전 9.00 이상에서 지원됩니다.
