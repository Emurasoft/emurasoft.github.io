# Editor\_SetSelLength

選択テキストの長さを設定します。このインライン関数を使うか、または [EE\_SET\_SEL\_LENGTH メッセージ](../message/ee_set_sel_length) を直接送ることができます。

```cpp
void Editor_SetSelLength( HWND hwnd, UINT_PTR nLen );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nLen`

選択テキストの長さを指定します。

## 戻り値

戻り値は利用されません。
