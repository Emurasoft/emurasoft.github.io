# EE\_SET\_OUTLINE\_ARRAY

為指定的多行設定大綱級別。您能明確地傳送該訊息或用
[Editor\_SetOutlineArray](../macro/editor_setoutlinearray) 內嵌函式。

```cpp
EE_SET_OUTLINE_ARRAY
wParam = (WPARAM) 0;
lParam = (LPARAM) (OUTLINE_ARRAY_INFO*) pOutlineArrayInfo;
```

## 參數

`pOutlineArrayInfo`

指標指向一個 [OUTLINE\_ARRAY\_INFO](../structure/outline_array_info) 結構。

## 返回值

如果沒有變更，返回值是 FALSE。否則，返回值是 TRUE。以磁碟式模式開啟 (EI\_IS\_LARGE\_DOC 返回 TRUE) 或處於快速檢視模式的文件不會被變更。

如果 EmEditor 的大綱顯示條或大綱導引已開啟，EmEditor 會自行計算級別，並取代您設定的級別。

## 支援版本

支援 EmEditor 13 或之後的版本。
