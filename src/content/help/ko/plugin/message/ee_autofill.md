# EE\_AUTOFILL

CSV 문서에서 자동 채우기 또는 빠른 채우기 작업을 수행합니다. 이 메시지를 명시적으로 보내거나 [Editor\_AutoFill](../macro/editor_autofill) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_AUTOFILL
wParam = 0;
lParam = (LPARAM) (AUTOFILL_INFO*) pInfo;
```

## 매개 변수

`pInfo`

[AUTOFILL\_INFO](../structure/autofill_info) 구조체에 대한 포인터입니다.

## 반환 값

메시지가 성공하면 반환 값은 다음 값의 조합일 수 있습니다. 반환 값 0은 자동 채우기 또는 빠른 채우기 작업을 완료할 패턴을 감지하지 못했음을 의미합니다. 음수 값은 메시지가 실패했음을 의미합니다. 문서가 CSV 셀 선택 모드여야 합니다. 그렇지 않으면 반환 값은 E\_FAIL입니다. `pInfo`가 NULL이거나 `cbSize` 멤버가 올바르지 않으면 반환 값은 E\_INVALIDARG입니다. 빠른 보기 모드에서는 반환 값이 E\_NOTIMPL입니다.

| 값 | 의미 |
| --- | --- |
| S\_FILL\_COPY | 원본 범위의 값을 대상 범위로 복사하며, 필요하면 반복합니다. |
| S\_FILL\_SERIES | 원본 범위의 값을 계열로 대상 범위까지 확장합니다. |
| S\_FILL\_FLASH | 빠른 채우기 작업을 수행합니다. 즉, 감지된 패턴에 따라 원본 범위의 값을 대상 범위로 확장합니다. 이 플래그는 세로 방향에서만 유효합니다. |

## 버전

EmEditor 버전 17.5 이상에서 지원됩니다.
