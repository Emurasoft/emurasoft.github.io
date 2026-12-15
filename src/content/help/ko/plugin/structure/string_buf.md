# STRING\_BUF

[EE\_INFO 메시지](../message/ee_info)에서 사용됩니다.

```cpp
typedef struct _STRING_BUF {
	LPWSTR pBuf;
	UINT cchBuf;
} STRING_BUF;
```

## 멤버

`pBuf`

문자열을 받을 버퍼를 지정합니다.

`cchBuf`

버퍼의 크기를 문자 단위로 지정합니다.

## 버전

버전 20.6 이상에서 지원됩니다.
