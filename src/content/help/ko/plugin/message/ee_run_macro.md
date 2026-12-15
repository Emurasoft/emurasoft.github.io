# EE\_RUN\_MACRO

매크로를 실행합니다. 이 메시지를 명시적으로 보내거나 [Editor\_RunMacro](../macro/editor_runmacro) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_RUN_MACRO
wParam = 0;
lParam = (LPARAM) (RUN_MACRO_INFO*) pRMI;
```

## 매개 변수

`pRMI`

[RUN\_MACRO\_INFO](../structure/run_macro_info) 구조체에 대한 포인터입니다.

## 반환 값

반환 값은 다음 값 중 하나입니다.

|     |     |
| --- | --- |
| S\_OK | 성공. |
| S\_FALSE | 구문 오류 같은 매크로 오류가 발생했습니다. |
| S\_EDIT\_TEMP | 매크로 오류가 발생했지만 소스 코드가 텍스트 파일에 있지 않아 편집할 소스 코드를 열 수 없었습니다. 호출자는 ptErrorPos 매개 변수가 제공하는 정보에 따라 커서 위치를 설정하여 소스 파일을 열어야 합니다. |
| E\_FAIL | 심각한 오류가 발생했습니다. |

## 버전

EmEditor 버전 9.00 이상에서 지원됩니다.
