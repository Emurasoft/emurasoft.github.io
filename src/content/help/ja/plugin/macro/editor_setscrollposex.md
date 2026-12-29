# Editor\_SetScrollPosEx

スクロールバーの位置を設定します。このインライン関数を使うか、または [EE\_SET\_SCROLL\_POS メッセージ](../message/ee_set_scroll_pos) を直接送ることができます。

```cpp
void Editor_SetScrollPosEx( HWND hwnd, POINT_PTR* pptPos, BOOL bCanMoveCursor );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pptPos`

スクロールバーの位置を指定した [POINT\_PTR 構造体](../structure/point_ptr) へのポインターを指定します。`y` は下にスクロールした表示行の数、`x` は右にスクロールした桁数です。どちらも 0 から始まります。ヘディング行が一番上に固定されている場合、スクロールする最初の表示行を求めるには、`y` にヘディング行の数を加えてください。どちらかが負の値の場合は、何も起こりません。末尾を越える位置は、範囲内に制限されます。

`bCanMoveCursor`

TRUE で、かつプロパティの [\[スクロールでカーソルも移動\] チェック ボックス](../../dlg/properties/scroll/index) がチェックされている場合、カーソル位置も移動します。文字列が選択されている場合、または高速ビュー モードの場合、カーソル位置は移動しません。FALSE の場合、カーソル位置は移動しません。

## 戻り値

戻り値は利用されません。

## 例

次の例では、1 ページ下にスクロールします。\[スクロールでカーソルも移動\] チェック ボックスがチェックされている場合は、カーソルも同じ行数だけ移動します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	SIZE_PTR sizePage;
	Editor_GetScrollPos( hwndView, &pt );
	Editor_GetPageSize( hwndView, &sizePage );
	pt.y += sizePage.cy;
	Editor_SetScrollPosEx( hwndView, &pt, TRUE );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 5.00 以上で利用できます。
