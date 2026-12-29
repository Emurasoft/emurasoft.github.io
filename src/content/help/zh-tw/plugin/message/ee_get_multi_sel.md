# EE\_GET\_MULTI\_SEL

當多個選取範圍都可用時，檢索一個指定選取範圍的資訊。您能明確地傳送該訊息或用 [Editor\_GetMultiSel](../macro/editor_getmultisel) 內嵌函式。

```cpp
EE_GET_MULTI_SEL
wParam = (WPARAM) (UINT_PTR) iSel;
lParam = (LPARAM) (SEL_INFO*) pSelInfo;
```

## 參數

`iSel`

要檢索資訊的選取範圍的索引，從零開始。選取範圍從文件的頂端開始依序排列。如果數值是 -1，那麼選取範圍的數目會被返回。如果沒有多重選取，即使選取了文字，數目也是 0。在這種情況下，請使用 [Editor\_GetSelStart](../macro/editor_getselstart) 和 [Editor\_GetSelEnd](../macro/editor_getselend)。

`pSelInfo`

指標指向
[SEL\_INFO](../../plugin/structure/sel_info) 結構。

## 返回值

如果 `iSel` 是 -1，返回值是選取範圍的數目。否則，返回值是 TRUE 如果指定選取範圍的資訊被檢索。返回值是 FALSE 如果選取範圍不是多個選取範圍或者函式發生錯誤。

## 支援版本

支援 Version 13.00 或之後的版本。
