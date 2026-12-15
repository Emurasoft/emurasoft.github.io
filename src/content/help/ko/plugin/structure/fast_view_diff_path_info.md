# FAST\_VIEW\_DIFF\_PATH\_INFO

EI\_GET\_FAST\_VIEW\_DIFF\_PATH와 함께 [EE\_INFO 메시지](../message/ee_info)에서 사용됩니다.

```cpp
typedef struct _FAST_VIEW_DIFF_PATH_INFO {
	UINT cbSize;
	LPCWSTR pszFile;
	size_t cchBuf;
	LPWSTR pBuf;
} FAST_VIEW_DIFF_PATH_INFO;
```

## 필드

`cbSize`

sizeof( FAST\_VIEW\_DIFF\_PATH\_INFO )를 지정합니다.

`pszFile`

파일의 경로를 지정합니다.

`cchBuf`

종료 NULL을 포함한 버퍼의 크기를 문자 단위로 지정합니다.

`pBuf`

차이 파일의 경로를 받을 버퍼에 대한 포인터를 지정합니다. 이 값이 NULL이거나 버퍼가 너무 작으면 경로가 복사되지 않습니다. 필요한 크기를 알려면 `pBuf`를 NULL로 설정하여 메시지를 호출하고 반환 값에 1을 더하십시오.

## 버전

버전 26.4 이상에서 지원됩니다.
