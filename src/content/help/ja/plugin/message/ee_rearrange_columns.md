# EE\_REARRANGE\_COLUMNS

CSV 列を再配置します。このメッセージを直接送るか、または [Editor\_RearrangeColumns インライン関数](../macro/editor_rearrangecolumns) を使うことができます。

```cpp
EE_REARRANGE_COLUMNS
wParam = (WPARAM) (REARRANGE_COLUMNS_INFO*)pInfo;
lParam = 0;
```

## パラメーター

`pInfo`

[REARRANGE\_COLUMNS\_INFO 構造体](../structure/rearrange_columns_info) へのポインターを指定します。`cbSize` フィールドは sizeof(REARRANGE\_COLUMNS\_INFO) である必要があります。

## 戻り値

戻り値は HRESULT です。成功すると S\_OK (0) を返します。失敗するとエラー値を返します。高速ビューでは、編集が有効でない限り E\_NOTIMPL を返します。指定した列のいずれかを持たない行がある場合は失敗します。Version 26.5.3 以前では、失敗した時に、その行より前の行はすでに並べ替えられています。また、フィルターを使用している場合は、隠された行も変更されます。

## バージョン

Version 22.1 以上で利用できます。
