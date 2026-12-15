# EE\_GET\_MODIFIED

檢索文字的修改狀態。您能明確地發送該消息或用 [Editor\_GetModified](../macro/editor_getmodified) 或 [Editor\_DocGetModified](../macro/editor_docgetmodified) 內嵌函式。

```cpp
EE_GET_MODIFIED
wParam = (WPARAM) MAKEWPARAM(0, iDoc+1);
lParam = hDoc;
```

## 參數

`iDoc`

指定目標文檔的索引。應當指定一個從 1 開始的索引在 wParam 的高字處。如果 wParam 的高字處指定了 0，那麼目前使用中的文檔就會成為目標文檔。

`hDoc`

（可選）指定目標文檔的控制代碼。如果指定此參數，iDoc 必須為 0。

## 返回值

如果文字被修改，返回值是 TRUE。如果文字沒有被修改，返回值是 FALSE。
