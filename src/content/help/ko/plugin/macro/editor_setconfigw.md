# Editor\_SetConfigW

유니코드 문자열로 지정한 구성으로 변경합니다. 이 인라인 함수를 사용하거나 [EE\_SET\_CONFIGW](../message/ee_set_configw) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
Editor_SetConfigW( HWND hwnd, LPCWSTR szConfigName );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`szConfigName`

구성을 유니코드 문자열로 지정합니다.

## 반환 값

반환 값은 사용되지 않습니다.
