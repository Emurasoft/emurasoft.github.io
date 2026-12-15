# Editor\_SetOutlineLevel

지정한 논리 줄의 개요 수준을 설정합니다. 이 인라인 함수를 사용하거나 [EE\_SET\_OUTLINE\_LEVEL](../message/ee_set_outline_level) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
int Editor_SetOutlineLevel( HWND hwnd, INT_PTR nLogicalLine, int nLevel );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nLogicalLine`

논리 줄을 지정합니다.

`nLevel`

개요 수준을 지정합니다.

## 반환 값

반환 값은 지정한 논리 줄의 이전 개요 수준입니다. 오류가 발생하면 반환 값은 -1입니다. 문서가 매우 큰 경우(EI\_IS\_LARGE\_DOC가 TRUE를 반환하는 경우)에도 오류가 발생합니다.

## 버전

EmEditor Professional 버전 6.00 이상에서 지원됩니다.
