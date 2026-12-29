# EE\_SET\_OUTLINE\_ARRAY

지정한 여러 줄의 윤곽 수준을 설정합니다. 이 메시지를 명시적으로 보내거나 [Editor\_SetOutlineArray](../macro/editor_setoutlinearray) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_SET_OUTLINE_ARRAY
wParam = (WPARAM) 0;
lParam = (LPARAM) (OUTLINE_ARRAY_INFO*) pOutlineArrayInfo;
```

## 매개 변수

`pOutlineArrayInfo`

[OUTLINE\_ARRAY\_INFO](../structure/outline_array_info) 구조체에 대한 포인터입니다.

## 반환 값

변경이 없었으면 반환 값은 FALSE입니다. 그렇지 않으면 반환 값은 TRUE입니다. 디스크 기반 모드(EI\_IS\_LARGE\_DOC가 TRUE를 반환하는 경우) 또는 빠른 보기 모드로 열린 문서는 변경되지 않습니다.

EmEditor의 윤곽 모음 또는 윤곽 가이드가 열려 있으면 EmEditor가 직접 수준을 계산하여, 설정한 수준을 바꿉니다.

## 버전

EmEditor Professional 버전 13 이상에서 지원됩니다.
