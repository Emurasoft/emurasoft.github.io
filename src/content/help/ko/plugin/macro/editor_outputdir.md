# Editor\_OutputDir

출력 모음의 현재 디렉터리를 설정합니다. 이 인라인 함수를 사용하거나 [EE\_OUTPUT\_DIR](../message/ee_output_dir) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
BOOL Editor_OutputDir( HWND hwnd, LPCWSTR pszCurrDir );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pszCurrDir`

현재 디렉터리를 지정합니다. 텍스트에 현재 디렉터리에서만 이동할 수 있는 상대 경로가 포함된 경우 이 정보가 필요합니다.

## 반환 값

반환 값은 사용되지 않습니다.

## 버전

EmEditor 버전 7.00 이상에서 지원됩니다.
