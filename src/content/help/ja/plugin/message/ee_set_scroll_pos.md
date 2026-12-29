# EE\_SET\_SCROLL\_POS

スクロールバーの位置を設定します。このメッセージを直接送るか、または [Editor\_SetScrollPos インライン関数](../macro/editor_setscrollpos)、または [Editor\_SetScrollPosEx インライン関数](../macro/editor_setscrollposex) を使うことができます。

```cpp
EE_SET_SCROLL_POS
wParam = (WPARAM) (BOOL) bCanMoveCursor;
lParam = (LPARAM) (POINT_PTR*) pptPos;
```

## パラメーター

`bCanMoveCursor`

TRUE で、かつプロパティの [\[スクロールでカーソルも移動\] チェック ボックス](../../dlg/properties/scroll/index) がチェックされている場合、カーソル位置も移動します。文字列が選択されている場合、または高速ビュー モードの場合、カーソル位置は移動しません。FALSE の場合、カーソル位置は移動しません。

`pptPos`

スクロールバーの位置を指定した [POINT\_PTR 構造体](../structure/point_ptr) へのポインターを指定します。`y` は下にスクロールした表示行の数、`x` は右にスクロールした桁数です。どちらも 0 から始まります。ヘディング行が一番上に固定されている場合、スクロールする最初の表示行を求めるには、`y` にヘディング行の数を加えてください。どちらかが負の値の場合は、何も起こりません。末尾を越える位置は、範囲内に制限されます。

## 戻り値

戻り値は利用されません。

## バージョン

Version 3.00 以上で利用できます。ただし、bCanMoveCursor は、Version 5.00 以上で利用できます。Version 5.00 未満では、bCanMoveCursor は常に FALSE とみなされます。
