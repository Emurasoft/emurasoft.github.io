# Editor\_GetDroppedFile

가장 최근에 끌어다 놓은 파일을 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_DROPPED\_FILE](../message/ee_get_dropped_file) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
UINT Editor_GetDroppedFile( HWND hwnd, int nIndex, LPWSTR pszBuf );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nIndex`

끌어다 놓은 파일의 인덱스를 지정합니다. 0부터 시작하는 인덱스를 지정해야 합니다. -1을 지정하면 끌어다 놓은 파일의 총 개수가 반환됩니다.

`pszBuf`

끌어다 놓은 파일 이름을 받을 버퍼를 지정합니다. 버퍼의 크기는 최소 MAX\_PATH 문자여야 합니다. nIndex에 -1을 지정한 경우 이 매개 변수는 NULL일 수 있습니다.

## 반환 값

지정한 인덱스에 끌어다 놓은 파일이 있으면 반환 값은 0이 아닌 값입니다. nIndex에 -1을 지정하면 반환 값은 끌어다 놓은 파일의 총 개수입니다.

## 버전

EmEditor 버전 8.00 이상에서 지원됩니다.
