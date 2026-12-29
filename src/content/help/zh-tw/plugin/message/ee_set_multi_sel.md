# EE\_SET\_MULTI\_SEL

當多個選取內容可用時，設定指定的選取內容的資訊。您能明確地傳送該訊息或用
[Editor\_SetMultiSel](../macro/editor_setmultisel) 內嵌函式。

```cpp
EE_SET_MULTI_SEL
wParam = (WPARAM) (UINT_PTR) iSel;
lParam = (LPARAM) (const SEL_INFO*) pSelInfo;
```

## 參數

`iSel`

將設定其資訊的選取內容的索引。

`pSelInfo`

指標指向
[SEL\_INFO](../structure/sel_info) 結構。

## 返回值

如果設定了指定的選取內容資訊，則為 TRUE。如果選取內容不是多選模式或函式中發生錯誤，則返回值為 FALSE。在快速檢視模式中，返回值也是 FALSE。

## 支援版本

支援 Version 20.2 或之後的版本。
