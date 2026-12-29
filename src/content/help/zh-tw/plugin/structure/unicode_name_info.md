# UNICODE\_NAME\_INFO

用於 [EE\_GET\_UNICODE\_NAME 訊息](../message/ee_get_unicode_name)。

```cpp
typedef struct _UNICODE_NAME_INFO {
	UINT cbSize;
	int cchBuf;
	LPWSTR pBuf;
	LPCWSTR pstrSrc;
	int cchSrc;
} UNICODE_NAME_INFO;
```

## 欄位

`cbSize`

指定這個結構的大小，sizeof( UNICODE\_NAME\_INFO )。

`cchBuf`

以位元組為單位指定緩衝區大小，包括終止空字元。

`pBuf`

指定指標指向的能檢索 Unicode 名的緩衝區。

`pstrSrc`

指定源字元或字串。

`cchSrc`

指定在 `pstrSrc` 中指定的字元數。如果指定 -1，`pstrSrc` 必須以 null 結尾，並使用其長度。

## 版本

支援 EmEditor Professional 19.1 或之後的版本。
