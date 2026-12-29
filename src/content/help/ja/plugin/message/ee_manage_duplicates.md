# EE\_MANAGE\_DUPLICATES

重複行を削除またはブックマークします。このメッセージを直接送るか、または
[Editor\_ManageDuplicates インライン関数](../macro/editor_manageduplicates) を使うことができます。

```cpp
EE_MANAGE_DUPLICATES
wParam = 0;
lParam = (LPARAM) (MANAGE_DUPLICATES_INFO*) pManageDuplicatesInfo;
```

## パラメーター

`pManageDuplicatesInfo`

[MANAGE\_DUPLICATES\_INFO 構造体](../structure/manage_duplicates_info) へのポインターを指定します。

## 戻り値

戻り値は HRESULT 値になります。0 以上の整数は成功を意味し、0 未満の整数は失敗を意味します。文書にフィルターがかけられている場合など、何も変更されなかった場合、戻り値は S\_FALSE になります。高速ビュー モードでは、MANAGE\_DUPLIDATES\_INSPECT\_SEL\_ONLY が指定されている場合、または行を削除する操作で編集が有効でない場合、戻り値は E\_NOTIMPL になります。

## バージョン

Version 16.4 以上で利用できます。
