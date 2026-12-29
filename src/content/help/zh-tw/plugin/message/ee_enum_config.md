# EE\_ENUM\_CONFIG

列舉可用的組態。您能明確地傳送該訊息或用 [Editor\_EnumConfig](../macro/editor_enumconfig) 內嵌函式。

```cpp
EE_ENUM_CONFIG
wParam = (WPARAM) (size_t) cchBuf;
lParam = (LPARAM) (LPWSTR) pBuf;
```

## 參數

`cchBuf`

用字元數指定緩衝區大小。要注意的是兩個空字元會被新增到組態清單末尾。如果指定的數值為 0，該訊息會返回檢索組態清單的必需大小。

`pBuf`

指定指標指向緩衝區來檢索組態清單。在這個緩衝區內，由一個空字元分隔的可用的組態清單會被檢索。兩個空字元會被新增到組態清單末尾。如果 `cchBuf` 為 0，`pBuf` 可以是 NULL。

## 返回值

返回值是檢索組態清單的必需大小。

## 支援版本

支援 EmEditor 6.00 或之後的版本。
