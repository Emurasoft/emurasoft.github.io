# EE\_REDRAW

ウィンドウの再描画を行うかどうかを指定します。このメッセージを直接送るか、または [Editor\_Redraw インライン関数](../macro/editor_redraw) を使うことができます。

```cpp
EE_REDRAW
wParam = (WPARAM)bRedraw;
lParam = (LPARAM)0;
```

## パラメーター

`bRedraw`

FALSE を指定すると、それ以降、再び TRUE を指定して呼び出すまで、ウィンドウの再描画を行わなくなります。再描画が停止されていない場合、TRUE を指定しても何も起こりません。呼び出しの回数は数えられません。TRUE を指定して 1 回呼び出すと、それまでに FALSE を指定した呼び出しはすべて無効になります。

## 戻り値

戻り値は利用されません。
