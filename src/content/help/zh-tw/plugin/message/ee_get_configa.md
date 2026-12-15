# EE\_GET\_CONFIGA

檢索所選取的配置名稱為 ANSI 字符串。您能明確地發送該消息或用 [Editor\_DocGetConfigA](../macro/editor_docgetconfiga) 內嵌函式或
[Editor\_GetConfigA](../macro/editor_getconfiga) 內嵌函式。

```cpp
EE_GET_CONFIGA
wParam = MAKEWPARAM(0, (iDoc)+1);
lParam = (LPARAM) (LPSTR) szConfigName;
```

## 參數

`iDoc`

指定目標文件的索引。應當指定一個從 1 開始的索引在 wParam 的高字處。如果 wParam 的高字處指定了 0，那么目前使用中的文件就會成為目標文件。

`szConfigName`

指定會接收配置名稱的一個緩沖區。緩沖區大小必須至少是 MAX\_CONFIG\_NAME 所標示的位元數。

## 返回值

不使用返回值。
