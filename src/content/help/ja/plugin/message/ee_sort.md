# EE\_SORT

文書を並べ替えます。このメッセージを直接送るか、または
[Editor\_Sort インライン関数](../macro/editor_sort) を使うことができます。

```cpp
EE_SORT
wParam = 0;
lParam = (LPARAM) (SORT_INFO*) pSortInfo;
```

## パラメーター

`pSortInfo`

[SORT\_INFO 構造体](../structure/sort_info) へのポインターを指定します。

## 戻り値

行または列が並べ替えられた場合は S\_OK を返します。文書にフィルターがかけられている場合など、何も並べ替えられなかった場合は S\_FALSE を返します。負の値は失敗を意味します。SORT\_SELECTION\_ONLY が指定されていて何も選択されていない場合、戻り値は E\_NO\_SELECTION になります。`nNumOfColumns` が 0 の場合、または CSV 文書でない文書で列が指定されている場合、戻り値は E\_INVALIDARG になります。高速ビュー モードでは、編集が有効でない限り E\_NOTIMPL を返します。

## バージョン

Version 16.4 以上で利用できます。
