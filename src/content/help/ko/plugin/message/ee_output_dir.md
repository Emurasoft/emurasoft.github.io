# EE\_OUTPUT\_DIR

출력 모음의 현재 디렉터리를 설정합니다. 이 메시지를 명시적으로 보내거나 [Editor\_OutputDir](../macro/editor_outputdir) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_OUTPUT_DIR
wParam = 0;
lParam = (LPARAM) (LPCWSTR) szCurrDir;
```

## 매개 변수

`szCurrDir`

현재 디렉터리를 지정합니다. 텍스트에 현재 디렉터리에서만 이동할 수 있는 클릭 가능한 상대 경로가 포함된 경우 이 정보가 필요합니다.

## 반환 값

반환 값은 사용되지 않습니다.

## 버전

EmEditor 버전 7.00 이상에서 지원됩니다.
