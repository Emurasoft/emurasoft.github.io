# EE\_SET\_CONFIGW

유니코드 문자열로 지정한 구성으로 변경합니다. 이 메시지를 명시적으로 보내거나 [Editor\_SetConfigW](../macro/editor_setconfigw) 인라인 함수 또는 [Editor\_DocSetConfigW](../macro/editor_docsetconfigw) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_SET_CONFIGW
wParam = MAKEWPARAM(0, (iDoc)+1);
lParam = (LPARAM) (LPCWSTR) szConfigName;
```

## 매개 변수

`iDoc`

대상 문서가 있는 탭의 인덱스를 지정합니다. 탭의 분할 창에 두 문서가 있으면 활성 문서가 대상이 됩니다. wParam의 상위 워드에 1부터 시작하는 인덱스를 지정해야 합니다. wParam의 상위 워드에 0을 지정하면 현재 활성 문서가 대상이 됩니다.

`szConfigName`

구성을 유니코드 문자열로 지정합니다.

## 반환 값

구성이 존재하고 선택되면 TRUE를 반환합니다. 그렇지 않으면 FALSE를 반환합니다.

## 버전

EmEditor Professional 버전 3.00 이상에서 지원됩니다. 단, iDoc 매개 변수는 버전 5.00 이상에서 지원됩니다.
