# EE\_PIVOT\_TABLE

CSV 文書のピボット テーブルを作成します。このメッセージを直接送るか、または [Editor\_PivotTable インライン関数](../macro/editor_pivottable) を使うことができます。

```cpp
EE_PIVOT_TABLE
wParam = (WPARAM)(PIVOT_TABLE_INFO*)pInfo;
lParam = 0;
```

## パラメーター

`pInfo`

[PIVOT\_TABLE\_INFO 構造体](../structure/pivot_table_info) へのポインターを指定します。

## 戻り値

失敗すると負の値を返します。

高速ビュー モードでは、E\_NOTIMPL を返します。

## バージョン

Version 21.4 以上で利用できます。
