# EE\_GET\_UNICODE\_NAME

檢索指定字元或字串的 Unicode 名。您能明確地傳送該訊息或用 [Editor\_GetUnicodeName 內嵌函式](../macro/editor_getunicodename)。

```cpp
EE_GET_UNICODE_NAME
wParam = (WPARAM)(UNICODE_NAME_INFO*)pUNI;
lParam = 0;
```

## 參數

`pUNI`

指定指標指向 [UNICODE\_NAME\_INFO 結構](../structure/unicode_name_info)。

## 返回值

如果 UNICODE\_NAME\_INFO 結構的 `cchBuf` 欄位是零，那返回值則是用字元數表示的一個會接收文字的緩衝區的必需大小。否則，返回值是複製到緩衝區的字元數，不包括終止空字元。

如果 `cbSize` 欄位不是 `sizeof(UNICODE_NAME_INFO)`，或 `pstrSrc` 欄位為 NULL，返回值為 0。

## 版本

支援 EmEditor Professional 19.1 或之後的版本。
