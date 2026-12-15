# Editor\_Redraw

ウィンドウの再描画を行うかどうかを指定します。このインライン関数を使うか、または [EE\_REDRAW メッセージ](../message/ee_redraw) を直接送ることができます。

```cpp
void Editor_Redraw( HWND hwnd, BOOL bRedraw );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`bRedraw`

FALSE を指定すると、それ以降、再び TRUE を指定して呼び出すまで、ウィンドウの再描画を行わなくなります。

## 戻り値

戻り値は利用されません。
