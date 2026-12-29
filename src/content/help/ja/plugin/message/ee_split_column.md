# EE\_SPLIT\_COLUMN

現在の CSV 文書の指定された列を分割します。このメッセージを直接送るか、または [Editor\_SplitColumn インライン関数](../macro/editor_splitcolumn) を使うことができます。

```cpp
EE_SPLIT_COLUMN
wParam = (WPARAM)(SPLIT_COLUMN_INFO*)pInfo;
lParam = 0;
```

## パラメーター

`pInfo`

[SPLIT\_COLUMN\_INFO 構造体](../structure/split_column_info) へのポインターを指定します。

## 戻り値

失敗すると負の値を返します。

高速ビュー モードでは、編集が有効でない限り E\_NOTIMPL を返します。

## バージョン

Version 19.9 以上で利用できます。
