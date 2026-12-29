# Editor\_Redraw

ウィンドウの再描画を行うかどうかを指定します。このインライン関数を使うか、または [EE\_REDRAW メッセージ](../message/ee_redraw) を直接送ることができます。

```cpp
void Editor_Redraw( HWND hwnd, BOOL bRedraw );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`bRedraw`

FALSE を指定すると、それ以降、再び TRUE を指定して呼び出すまで、ウィンドウの再描画を行わなくなります。再描画が停止されていない場合、TRUE を指定しても何も起こりません。呼び出しの回数は数えられません。TRUE を指定して 1 回呼び出すと、それまでに FALSE を指定した呼び出しはすべて無効になります。

## 戻り値

戻り値は利用されません。

## 例

次の例では、1,000 行を挿入します。すべての行を挿入するまでウィンドウを再描画しないため、処理が速くなります。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_Redraw( hwndView, FALSE );
	for( int i = 1; i <= 1000; i++ ){
		WCHAR sz[40];
		swprintf_s( sz, L"Line %d\r\n", i );
		Editor_InsertW( hwndView, sz );
	}
	Editor_Redraw( hwndView, TRUE );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。
