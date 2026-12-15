# Editor\_SetSelView

選択テキストの開始位置と終了位置を設定します。このインライン関数を使うか、または [EE\_SET\_SEL\_VIEW メッセージ](../message/ee_set_sel_view) を直接送ることができます。

```cpp
void Editor_SetSelView( HWND hwnd, POINT_PTR* pptSelStart, POINT_PTR* pptSelEnd );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pptSelStart`

選択テキストの開始位置を表す [POINT\_PTR 構造体](../structure/point_ptr) へのポインターを指定します。位置は表示座標になります。

`pptSelEnd`

選択テキストの終了位置を表す [POINT\_PTR 構造体](../structure/point_ptr) へのポインターを指定します。位置は表示座標になります。

## 戻り値

戻り値は利用されません。
