# EE\_REG\_QUERY\_VALUE

EmEditor 설정에 따라 레지스트리 또는 INI 파일에서 지정한 값의 데이터를 가져옵니다. 이 메시지를 명시적으로 보내거나 [Editor\_RegQueryValue](../macro/editor_regqueryvalue) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_REG_QUERY_VALUE
wParam = 0;
(REG_QUERY_VALUE_INFO*)lParam = pRegQueryValueInfo;
```

## 매개 변수

`pRegQueryValueInfo`

[REG\_QUERY\_VALUE\_INFO 구조체](../structure/reg_query_value_info)에 대한 포인터입니다. `cbSize` 멤버는 sizeof(REG\_QUERY\_VALUE\_INFO)여야 하며, 그렇지 않으면 메시지는 아무 작업도 하지 않고 0을 반환합니다.

## 반환 값

메시지가 성공하면 반환 값은 ERROR\_SUCCESS입니다.

메시지가 실패하면 반환 값은 Winerror.h에 정의된 0이 아닌 오류 코드입니다.

## 버전

EmEditor 버전 7.00 이상에서 지원됩니다.
