# EE\_SET\_STATUSA

ステータスメッセージにANSI文字列を設定します。このメッセージを直接送るか、または
[Editor\_SetStatusA インライン関数](../macro/editor_setstatusa) を使うことができます。

ステータス バーが非表示の場合は、何も起こりません。

```cpp
EE_SET_STATUSA
wParam = 0;
lParam = (LPARAM) (LPCSTR) szStatus;
```

## パラメーター

`szStatus`

ステータスバーに表示するメッセージ文字列を指定します。

## 戻り値

戻り値は利用されません。
