# EE\_UNPIVOT

CSV データを平坦化して、列を行に変換します。このメッセージを直接送るか、または [Editor\_Unpivot インライン関数](../macro/editor_unpivot) を使うことができます。

```cpp
EE_UNPIVOT
wParam = (WPARAM)(UNPIVOT_INFO*)pInfo;
lParam = 0;
```

## パラメーター

`pInfo`

[UNPIVOT\_INFO 構造体](../structure/unpivot_info) へのポインターを指定します。

## 戻り値

失敗すると負の値を返します。

Version 26.5.3 以前では、パラメーターが正しければ、変換自体に失敗しても S\_OK を返します。

高速ビュー モードでは、E\_NOTIMPL を返します。

## バージョン

Version 21.4 以上で利用できます。
