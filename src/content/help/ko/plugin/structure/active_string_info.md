# ACTIVE\_STRING\_INFO

[EE\_GET\_ACTIVE\_STRING](../message/ee_get_active_string) 메시지에서 사용됩니다.

```cpp
typedef struct _ACTIVE_STRING_INFO {
	UINT cbSize;
	LPWSTR pBuf;
	UINT cchBuf;
	UINT nFlags;
} ACTIVE_STRING_INFO;
```

## 멤버

`cbSize`

이 데이터 구조체의 크기(바이트 단위)입니다. [EE\_GET\_ACTIVE\_STRING](../message/ee_get_active_string) 메시지를 보내기 전에 이 멤버를 sizeof( ACTIVE\_STRING\_INFO )로 설정하십시오.

`pBuf`

활성 문자열을 받을 버퍼를 지정합니다.

`cchBuf`

버퍼의 크기를 문자 단위로 지정합니다. 버퍼가 너무 작으면 빈 문자열을 받습니다.

`nFlags`

현재 사용되지 않습니다.

## 버전

버전 16.9 이상에서 지원됩니다.
