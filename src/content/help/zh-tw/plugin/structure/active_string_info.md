# ACTIVE\_STRING\_INFO

用於 [EE\_GET\_ACTIVE\_STRING](../message/ee_get_active_string) 訊息。

```cpp
typedef struct _ACTIVE_STRING_INFO {
	UINT cbSize;
	LPWSTR pBuf;
	UINT cchBuf;
	UINT nFlags;
} ACTIVE_STRING_INFO;
```

## 成員

`cbSize`

以位元組為單位的資料結構大小。在傳送 [EE\_GET\_ACTIVE\_STRING](../message/ee_get_active_string) 訊息之前，把這個成員設為 sizeof( ACTIVE\_STRING\_INFO )。

`pBuf`

指定要接收使用中的字串的緩衝區。

`cchBuf`

用字元數指定緩衝區大小。如果緩衝區太小，則會接收空字串。

`nFlags`

目前不使用。

## 版本

支援 EmEditor Professional 16.9 或之後的版本。
