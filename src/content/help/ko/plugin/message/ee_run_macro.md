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

| 값 | 의미 |
| --- | --- |
| S\_OK | 매크로가 실행되었습니다. 매크로에서 오류가 발생했으면 EmEditor가 대화 상자에 오류를 표시하며, 이 경우에도 반환 값은 S\_OK입니다. |
| S\_ASYNC | 매크로가 시작되었지만 아직 끝나지 않았습니다. 이 값은 MACRO\_SYNC\_ONLY를 지정하지 않은 경우에만 반환됩니다. |
| S\_EDIT\_TEMP | 매크로 오류가 발생하여 사용자가 대화 상자에서 **편집**을 클릭했지만, 소스 코드가 텍스트 파일에 있지 않습니다. 호출자는 ptErrorPos 매개 변수가 제공하는 정보에 따라 커서 위치를 설정하여 소스 파일을 열어야 합니다. |
| E\_FAIL 또는 다른 음수 값 | 매크로를 실행할 수 없었습니다. |

MACRO\_SYNC\_ONLY를 지정하지 않으면 매크로가 끝나기 전에 함수가 반환될 수 있습니다. 이 경우 오류 위치와 출력 문자열은 반환되지 않습니다.

## 버전

EmEditor 버전 9.00 이상에서 지원됩니다.
