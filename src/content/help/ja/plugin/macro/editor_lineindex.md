# Editor\_LineIndex

指定した行番号のシリアル位置を返します。このインライン関数を使うか、または [EE\_LINE\_INDEX メッセージ](../message/ee_line_index) を直接送ることができます。

```cpp
UINT_PTR Editor_LineIndex( HWND hwnd, BOOL bLogical, UINT_PTR yLine );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`bLogical`

論理座標を指定する場合は TRUE を、表示座標を指定する場合は FALSE を指定します。

`yLine`

行番号を指定します。このパラメーターに (UINT)(-1) を指定すると、現在行 (カーソル位置の行) の番号を指定することになります。-1 を指定した場合、`bLogical` に関係なく、カーソルを含む論理行が使用されます。

## 戻り値

シリアル位置を返します。
