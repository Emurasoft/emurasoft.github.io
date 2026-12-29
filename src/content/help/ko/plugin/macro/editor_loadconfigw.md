# Editor\_LoadConfigW

유니코드 문자열의 이름으로 지정한 구성을 다시 로드합니다. 이 인라인 함수를 사용하거나 [EE\_LOAD\_CONFIGW](../message/ee_load_configw) 메시지를 명시적으로 보낼 수 있습니다.

`WriteProfileBinary`로 구성의 속성을 변경한 후에 호출하십시오. 그러면 EmEditor의 모든 창이 새 설정을 사용합니다. 예시는 [EmEditor의 설정 (튜토리얼)](../tutorial/editor_settings)을 참조하십시오.

```cpp
BOOL Editor_LoadConfigW( HWND hwnd, LPCWSTR szConfigName );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`szConfigName`

다시 로드할 구성의 이름을 지정합니다.

## 반환 값

지정한 구성이 존재하면 반환 값은 TRUE입니다. 그렇지 않으면 반환 값은 FALSE입니다.
