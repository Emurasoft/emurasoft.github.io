# EE\_SET\_SCROLL\_POS

スクロールバーの位置を設定します。このメッセージを直接送るか、または [Editor\_SetScrollPos インライン関数](../macro/editor_setscrollpos)、または [Editor\_SetScrollPosEx インライン関数](../macro/editor_setscrollposex) を使うことができます。

```cpp
EE_SET_SCROLL_POS
wParam = (WPARAM) (BOOL) bCanMoveCursor;
lParam = (LPARAM) (POINT_PTR*) pptPos;
```

## パラメーター

`bCanMoveCursor`

TRUE の場合、プロパティで [\[スクロールでカーソルも移動\] チェック ボックス](../../dlg/properties/scroll/index) がチェックされている場合、カーソル位置も移動します。文字列が選択されている場合、または高速ビュー モードの場合、カーソル位置は移動しません。FALSE の場合、カーソル位置は移動しません。

`pptPos`

スクロールバーの位置を指定した [POINT\_PTR 構造体](../structure/point_ptr) へのポインターを指定します。

## 戻り値

戻り値は利用されません。

## バージョン

Version 3.00 以上で利用できます。ただし、bCanMoveCursor は、Version 5.00 以上で利用できます。Version 5.00 未満では、bCanMoveCursor は常に FALSE を指定することになります。
