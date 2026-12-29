# Editor\_GetScrollPos

スクロールバーの位置を取得します。このインライン関数を使うか、または [EE\_GET\_SCROLL\_POS](../message/ee_get_scroll_pos) メッセージを直接送ることができます。

```cpp
void Editor_GetScrollPos( HWND hwnd, POINT_PTR* pptPos );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pptPos`

スクロールバー位置を格納するための [POINT\_PTR 構造体](../structure/point_ptr) へのポインターを指定します。`y` は下にスクロールした表示行の数、`x` は右にスクロールした桁数です。どちらも 0 から始まります。ヘディング行が一番上に固定されている場合、スクロールする最初の表示行を求めるには、`y` にヘディング行の数を加えてください。

## 戻り値

戻り値は利用されません。

## 例

次の例では、文書を 10 行下にスクロールします。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetScrollPos( hwndView, &pt );
	pt.y += 10;
	Editor_SetScrollPos( hwndView, &pt );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。
