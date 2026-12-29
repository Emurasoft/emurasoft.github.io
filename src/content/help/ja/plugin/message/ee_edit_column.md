# EE\_EDIT\_COLUMN

現在の CSV 文書の指定された列を移動、コピー、削除、結合、または選択します。このメッセージを直接送るか、または
[Editor\_EditColumn インライン関数](../macro/editor_editcolumn) を使うことができます。

```cpp
EE_EDIT_COLUMN
wParam = (WPARAM)(EDIT_COLUMN_INFO*)pInfo;
lParam = 0;
```

## パラメーター

`pInfo`

[EDIT\_COLUMN\_INFO 構造体](../structure/edit_column_info) へのポインターを指定します。動作はこの構造体のフラグで指定します。最初の空でない値を使用した列の結合 (COLUMN\_COALESCE) や、列の選択 (COLUMN\_SELECT または COLUMN\_SELECT\_NO\_HEADINGS) も指定できます。

## 戻り値

成功すると S\_OK を返します。列が移動もコピーもされなかった場合 (`iColumnTo` が範囲内にある場合など) は S\_FALSE を、失敗するとエラー値を返します。

高速ビュー モードでは、編集が有効な場合と列を選択する操作の場合を除き、E\_NOTIMPL を返します。

## バージョン

Version 19.7 以上で利用できます。
