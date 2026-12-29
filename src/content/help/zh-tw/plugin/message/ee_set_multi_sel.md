# EE\_SET\_MULTI\_SEL

當多個選取範圍可用時，設定指定的選取範圍的資訊。您能明確地傳送該訊息或用
[Editor\_SetMultiSel](../macro/editor_setmultisel) 內嵌函式。

```cpp
EE_SET_MULTI_SEL
wParam = (WPARAM) (UINT_PTR) iSel;
lParam = (LPARAM) (const SEL_INFO*) pSelInfo;
```

## 參數

`iSel`

將設定其資訊的選取範圍的索引，從零開始。選取範圍從文件的頂端開始依序排列。

`pSelInfo`

指標指向
[SEL\_INFO](../structure/sel_info) 結構。

## 返回值

如果設定了指定的選取範圍資訊，則為 TRUE。如果選取範圍不是多選模式或函式中發生錯誤，則返回值為 FALSE。在快速檢視模式中，返回值也是 FALSE。如果新的選取範圍與其他選取範圍重疊，它們會合併，選取範圍的數目會減少。如果您將選取範圍移動到另一個選取範圍之後或之前，索引會改變。

## 支援版本

支援 Version 20.2 或之後的版本。
