# EE\_CONVERT\_EX

문자를 변환합니다. 이 메시지를 명시적으로 보내거나 [Editor\_Convert](../macro/editor_convert) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_CONVERT_EX
wParam = (WPARAM) (CONVERT_INFO*)pInfo;
lParam = 0;
```

## 매개 변수

`pInfo`

[CONVERT\_INFO](../structure/convert_info) 구조체에 대한 포인터를 지정합니다.

## 반환 값

메시지가 성공하면 반환 값은 S\_OK이며, 변경된 내용이 없으면 S\_FALSE입니다. 실패하면 반환 값은 오류 HRESULT 값입니다. `pInfo`가 NULL이거나 `cbSize` 멤버가 올바르지 않으면 반환 값은 E\_INVALIDARG입니다. 문서가 읽기 전용이거나, 아무것도 선택되지 않았는데 FLAG\_CONVERT\_SELECT\_ALL을 지정하지 않으면 반환 값은 E\_FAIL입니다. 아무것도 선택되지 않은 경우 FLAG\_INDENT와 FLAG\_UNINDENT는 현재 줄을 변환합니다.

## 버전

버전 22.1 이상에서 지원됩니다.
