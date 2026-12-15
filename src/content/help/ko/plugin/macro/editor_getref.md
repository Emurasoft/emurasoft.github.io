# Editor\_GetRef

지정한 플러그 인의 참조 수를 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_REF](../message/ee_get_ref) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
int Editor_GetRef( HWND hwnd, ATOM atom );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`atom`

지정한 플러그 인 파일 이름의 아톰을 지정합니다.

## 반환 값

반환 값은 지정한 플러그 인의 참조 수입니다. 반환 값이 0 이하이면 지정한 플러그 인을 EmEditor에서 안전하게 언로드할 수 있습니다.
