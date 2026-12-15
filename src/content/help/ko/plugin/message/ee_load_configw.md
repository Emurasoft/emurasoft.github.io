# EE\_LOAD\_CONFIGW

유니코드 문자열로 이름을 지정한 구성을 다시 로드합니다. 이 메시지를 명시적으로 보내거나 [Editor\_LoadConfigW](../macro/editor_loadconfigw) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_LOAD_CONFIGW
wParam = 0;
lParam = (LPARAM) (LPCWSTR) szConfigName;
```

## 매개 변수

`szConfigName`

다시 로드할 구성의 이름을 지정합니다.

## 반환 값

구성이 존재하고 다시 로드되면 TRUE를 반환하고, 구성이 존재하지 않으면 FALSE를 반환합니다.
