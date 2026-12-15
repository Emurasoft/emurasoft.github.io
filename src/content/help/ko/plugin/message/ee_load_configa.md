# EE\_LOAD\_CONFIGA

ANSI 문자열로 이름을 지정한 구성을 다시 로드합니다. 이 메시지를 명시적으로 보내거나 [Editor\_LoadConfigA](../macro/editor_loadconfiga) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_LOAD_CONFIGA
wParam = 0;
lParam = (LPARAM) (LPCSTR) szConfigName;
```

## 매개 변수

`szConfigName`

다시 로드할 구성의 이름을 지정합니다.

## 반환 값

반환 값은 사용되지 않습니다.
