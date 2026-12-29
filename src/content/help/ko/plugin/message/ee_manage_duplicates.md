# EE\_MANAGE\_DUPLICATES

중복 줄을 삭제하거나 책갈피를 설정합니다. 이 메시지를 명시적으로 보내거나 [Editor\_ManageDuplicates](../macro/editor_manageduplicates) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_MANAGE_DUPLICATES
wParam = 0;
lParam = (LPARAM) (MANAGE_DUPLICATES_INFO*) pManageDuplicatesInfo;
```

## 매개 변수

`pManageDuplicatesInfo`

[MANAGE\_DUPLICATES\_INFO](../structure/manage_duplicates_info) 구조체에 대한 포인터입니다.

## 반환 값

HRESULT 값을 반환합니다. 0 또는 양수 값은 성공을, 음수 값은 실패를 의미합니다. 문서에 필터가 적용되어 있는 경우 등 아무것도 변경되지 않으면 반환 값은 S\_FALSE입니다. 빠른 보기 모드에서는 MANAGE\_DUPLIDATES\_INSPECT\_SEL\_ONLY를 지정한 경우, 또는 줄을 삭제하려는데 편집을 사용하도록 설정하지 않은 경우 반환 값이 E\_NOTIMPL입니다.

## 버전

EmEditor Professional 버전 16.4 이상에서 지원됩니다.
