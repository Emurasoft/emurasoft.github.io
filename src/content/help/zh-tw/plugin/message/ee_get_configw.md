# EE\_GET\_CONFIGW

檢索所選取的組態名稱為 Unicode 字串。您能明確地傳送該訊息或用 [Editor\_DocGetConfigW](../macro/editor_docgetconfigw) 內嵌函式或
[Editor\_GetConfigW](../macro/editor_getconfigw)
內嵌函式。

若要讀取組態的設定 (例如 Tab 間距)，請參閱[EmEditor 的設定 (教學)](../tutorial/editor_settings)。

```cpp
EE_GET_CONFIGW
wParam = MAKEWPARAM(0, (iDoc)+1);
lParam = (LPARAM) (LPWSTR) szConfigName;
```

## 參數

`iDoc`

指定目標文件的索引。應當指定一個從 1 開始的索引在 wParam 參數的高字處。如果 wParam 參數的高字處指定了 0，那麼目前使用中的文件就會成為目標文件。

`szConfigName`

指定會接收組態名稱的一個緩衝區。緩衝區大小必須至少是 MAX\_CONFIG\_NAME 個字元。

## 返回值

不使用返回值。
