# Editor\_SetScrollPosEx

スクロールバーの位置を設定します。このインライン関数を使うか、または [EE\_SET\_SCROLL\_POS メッセージ](../message/ee_set_scroll_pos) を直接送ることができます。

```cpp
void Editor_SetScrollPosEx( HWND hwnd, POINT_PTR* pptPos, BOOL bCanMoveCursor );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pptPos`

スクロールバーの位置を指定した [POINT\_PTR 構造体](../structure/point_ptr) へのポインターを指定します。

`bCanMoveCursor`

TRUE の場合、プロパティで [\[スクロールでカーソルも移動\] チェック ボックス](../../dlg/properties/scroll/index) がチェックされている場合 、カーソル位置も移動します。FALSE の場合、カーソル位置は移動しません。

## 戻り値

戻り値は利用されません。

## バージョン

Version 5.00 以上で利用できます。
