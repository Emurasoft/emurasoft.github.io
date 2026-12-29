# Editor\_SetScrollPos

スクロールバーの位置を設定します。このインライン関数を使うか、または [EE\_SET\_SCROLL\_POS メッセージ](../message/ee_set_scroll_pos) を直接送ることができます。

```cpp
void Editor_SetScrollPos( HWND hwnd, POINT_PTR* pptPos );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pptPos`

スクロールバーの位置を指定した [POINT\_PTR 構造体](../structure/point_ptr) へのポインターを指定します。カーソル位置は変更しません。`y` は下にスクロールした表示行の数、`x` は右にスクロールした桁数です。どちらも 0 から始まります。ヘディング行が一番上に固定されている場合、スクロールする最初の表示行を求めるには、`y` にヘディング行の数を加えてください。どちらかが負の値の場合は、何も起こりません。末尾を越える位置は、範囲内に制限されます。

## 戻り値

戻り値は利用されません。

## 例

次の例では、文書の先頭までスクロールします。カーソルは、ウィンドウの外に出てもかまいません。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt = { 0, 0 };
	Editor_SetScrollPos( hwndView, &pt );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

EmEditor Professional Version 3.00 以上で利用できます。
