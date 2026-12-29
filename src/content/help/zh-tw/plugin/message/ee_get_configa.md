# EE\_GET\_CONFIGA

檢索所選取的組態名稱為 ANSI 字串。您能明確地傳送該訊息或用 [Editor\_DocGetConfigA](../macro/editor_docgetconfiga) 內嵌函式或
[Editor\_GetConfigA](../macro/editor_getconfiga) 內嵌函式。

```cpp
EE_GET_CONFIGA
wParam = MAKEWPARAM(0, (iDoc)+1);
lParam = (LPARAM) (LPSTR) szConfigName;
```

## 參數

`iDoc`

指定目標文件的索引標籤的索引。如果該索引標籤在分割視窗中有兩個文件，則以使用中的文件為目標文件。應當在 wParam 的高位字組指定一個從 1 開始的索引。如果 wParam 的高位字組指定了 0，那麼目前使用中的文件就會成為目標文件。

`szConfigName`

指定會接收組態名稱的一個緩衝區。緩衝區大小必須至少是 MAX\_CONFIG\_NAME 個位元組。

## 返回值

不使用返回值。
