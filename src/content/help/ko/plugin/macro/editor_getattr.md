# Editor\_GetAttr

지정한 위치의 구성과 속성을 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_ATTR](../message/ee_get_attr) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
BOOL Editor_GetAttr( HWND hwnd, ATTR_INFO* pAI );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pAI`

[ATTR\_INFO](../structure/attr_info) 구조체에 대한 포인터입니다.

## 반환 값

성공하면 반환 값은 TRUE이고, 실패하면 FALSE입니다.

## 버전

EmEditor 버전 9.00 이상에서 지원됩니다.
