# Editor\_GetAttr

클립보드 기록의 지정한 위치에 있는 텍스트를 제거합니다. 이 인라인 함수를 사용하거나 [EE\_GET\_ATTR](../message/ee_get_attr) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
Editor_GetAttr( HWND hwnd, ATTR_INFO* pAI );
```

## 매개 변수

`pAI`

[ATTR\_INFO](../structure/attr_info) 구조체에 대한 포인터입니다.

## 반환 값

성공하면 반환 값은 TRUE이고, 실패하면 FALSE입니다.

## 버전

EmEditor 버전 9.00 이상에서 지원됩니다.
