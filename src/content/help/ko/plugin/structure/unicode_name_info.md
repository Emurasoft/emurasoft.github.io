# UNICODE\_NAME\_INFO

[EE\_GET\_UNICODE\_NAME 메시지](../message/ee_get_unicode_name)에서 사용됩니다.

```cpp
typedef struct _UNICODE_NAME_INFO {
	UINT cbSize;
	int cchBuf;
	LPWSTR pBuf;
	LPCWSTR pstrSrc;
	int cchSrc;
} UNICODE_NAME_INFO;
```

## 필드

`cbSize`

sizeof( UNICODE\_NAME\_INFO )를 지정합니다.

`cchBuf`

종료 NULL을 포함한 버퍼의 크기를 문자 단위로 지정합니다.

`pBuf`

유니코드 이름을 받을 버퍼에 대한 포인터를 지정합니다.

`pstrSrc`

원본 문자 또는 문자열을 지정합니다.

`cchSrc`

`pstrSrc`에 지정한 문자의 수를 지정합니다. -1을 지정하면 `pstrSrc`는 null로 끝나야 하며, 그 길이가 사용됩니다.

## 버전

버전 19.1 이상에서 지원됩니다.
