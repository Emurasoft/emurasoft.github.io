# STRING\_BUF

用於 [EE\_INFO 消息](../message/ee_info) 中。

```cpp
typedef struct _STRING_BUF {
	LPWSTR pBuf;
	UINT cchBuf;
} STRING_BUF;
```

## 成員

`pBuf`

指定用於檢索字串的緩沖區。

`cchBuf`

指定以字元為單位的緩沖區大小。

## 支持版本

支持 EmEditor Professional Version 20.6 或之後的版本。
