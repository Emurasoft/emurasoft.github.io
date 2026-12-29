# EE\_GET\_CONFIGA

선택된 구성 이름을 ANSI 문자열로 가져옵니다. 이 메시지를 명시적으로 보내거나 [Editor\_DocGetConfigA](../macro/editor_docgetconfiga) 인라인 함수 또는 [Editor\_GetConfigA](../macro/editor_getconfiga) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_GET_CONFIGA
wParam = MAKEWPARAM(0, (iDoc)+1);
lParam = (LPARAM) (LPSTR) szConfigName;
```

## 매개 변수

`iDoc`

대상 문서가 있는 탭의 인덱스를 지정합니다. 탭의 분할 창에 두 문서가 있으면 활성 문서가 대상이 됩니다. wParam의 상위 워드에 1부터 시작하는 인덱스를 지정해야 합니다. wParam의 상위 워드에 0을 지정하면 현재 활성 문서가 대상이 됩니다.

`szConfigName`

구성 이름을 받을 버퍼를 지정합니다. 버퍼의 크기는 최소 MAX\_CONFIG\_NAME바이트여야 합니다.

## 반환 값

반환 값은 사용되지 않습니다.
