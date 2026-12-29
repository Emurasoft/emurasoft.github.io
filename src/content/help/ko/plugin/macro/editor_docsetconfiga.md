# Editor\_DocSetConfigA

지정한 문서를 ANSI 문자열로 지정한 구성으로 변경합니다. 이 인라인 함수를 사용하거나 [EE\_SET\_CONFIGA](../message/ee_set_configa) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
BOOL Editor_DocSetConfigA( HWND hwnd, int iDoc, LPSTR szConfigName );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`iDoc`

대상 문서가 있는 탭의 0부터 시작하는 인덱스를 지정합니다. 탭의 분할 창에 두 문서가 있으면 활성 문서가 대상이 됩니다. -1을 지정하면 현재 활성 문서가 대상이 됩니다.

`szConfigName`

구성을 ANSI 문자열로 지정합니다.

## 반환 값

지정한 구성이 존재하고 선택되면 반환 값은 TRUE입니다. 그렇지 않으면 반환 값은 FALSE입니다.

## 버전

EmEditor Professional 버전 5.00 이상에서 지원됩니다.
