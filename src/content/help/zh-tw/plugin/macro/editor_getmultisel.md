# Editor\_GetMultiSel

當多個選區都可用時，檢索一個指定選區的資訊。您能直接用該內嵌函式或明確地傳送 [EE\_GET\_MULTI\_SEL](../message/ee_get_multi_sel) 訊息。

```cpp
UINT_PTR Editor_GetMultiSel( HWND hwnd, UINT_PTR iSel, SEL_INFO* pSelInfo );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`iSel`

要檢索資訊的選區的索引。如果數值是 -1，那麼選區的數目會被返回。

`pSelInfo`

指標至
[SEL\_INFO](../structure/sel_info) 結構。

## 返回值

如果 `iSel` 是 -1，返回值是選區的數目。否則，返回值是 TRUE 如果指定選區的資訊被檢索。返回值是 FALSE 如果選區不是多個選區或者函式發生錯誤。
