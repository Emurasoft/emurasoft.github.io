# Editor\_DocGetConfigW

지정한 문서에 선택된 구성 이름을 유니코드 문자열로 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_CONFIGW](../message/ee_get_configw) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
void Editor_DocGetConfigW( HWND hwnd, int iDoc, LPWSTR szConfigName );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`iDoc`

대상 문서의 인덱스를 지정합니다. -1을 지정하면 현재 활성 문서가 대상이 됩니다.

`szConfigName`

구성 이름을 받을 버퍼를 지정합니다. 버퍼의 크기는 워드 단위로 최소 MAX\_CONFIG\_NAME이어야 합니다.

## 반환 값

반환 값은 사용되지 않습니다.

## 버전

EmEditor Professional 버전 5.00 이상에서 지원됩니다.
