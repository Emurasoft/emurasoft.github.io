# EE\_INFO\_EX

EmEditor에서 사용하는 정보 매개 변수 중 하나의 값을 가져오거나 설정합니다. 이 메시지를 명시적으로 보내거나 [Editor\_DocInfoEx](../macro/editor_docinfoex) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_INFO_EX
wParam = (WPARAM)(INFO_EX_DATA*)pInfo;
lParam = 0;
```

## 매개 변수

`pInfo`

[`INFO_EX_DATA` 구조체](../structure/info_ex_data)에 대한 포인터입니다.

## 반환 값

지정한 매개 변수에 따라 다릅니다.

## 버전

EmEditor Professional 버전 21.8 이상에서 지원됩니다.
