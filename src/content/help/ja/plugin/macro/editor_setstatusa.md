# Editor\_SetStatusA

ステータスメッセージにANSI文字列を設定します。このインライン関数を使うか、または
[EE\_SET\_STATUSA メッセージ](../message/ee_set_statusa) を直接送ることができます。

ステータス バーが非表示の場合は、何も起こりません。

```cpp
void Editor_SetStatusA( HWND hwnd, LPCSTR szStatus );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`szStatus`

ステータスバーに表示するメッセージ文字列を指定します。

## 戻り値

戻り値は利用されません。
