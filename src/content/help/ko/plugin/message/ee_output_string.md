# EE\_OUTPUT\_STRING

출력 모음에 문자열을 추가합니다. 이 메시지를 명시적으로 보내거나 [Editor\_OutputString](../macro/editor_outputstring) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_OUTPUT_STRING
wParam = nFlags;
lParam = (LPARAM) (LPCWSTR) szString;
```

## 매개 변수

`nFlags`

다음 값의 조합을 지정합니다.

| 값 | 의미 |
| --- | --- |
| FLAG\_OPEN\_OUTPUT | 출력 모음을 엽니다. |
| FLAG\_CLOSE\_OUTPUT | 출력 모음을 닫습니다. |
| FLAG\_FOCUS\_OUTPUT | 키보드 포커스를 출력 모음으로 설정합니다. |
| FLAG\_CLEAR\_OUTPUT | 출력 모음의 내용을 지웁니다. |
| FLAG\_GREP\_OUTPUT | 출력 모음의 내용을 파일에서 찾기 결과로 취급하여, 줄을 두 번 클릭하면 해당 파일과 줄로 이동하게 합니다. 출력 모음을 아직 연 적이 없으면 줄 바꿈도 하지 않습니다. 이 설정은 출력 모음을 지우면 초기화됩니다. |

`szString`

추가할 문자열을 지정합니다. 출력 모음을 열거나 닫거나 지우기만 하려는 경우 이 매개 변수는 NULL일 수 있습니다.

## 반환 값

메시지가 성공하면 반환 값은 0이 아닌 값입니다. 메시지가 실패하면 반환 값은 0입니다.

## 버전

EmEditor 버전 7.00 이상에서 지원됩니다.
