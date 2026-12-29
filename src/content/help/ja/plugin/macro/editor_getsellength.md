# Editor\_GetSelLength

選択テキストの長さを取得します。このインライン関数を使うか、または [EE\_GET\_SEL\_LENGTH](../message/ee_get_sel_length) メッセージを直接送ることができます。

```cpp
UINT_PTR Editor_GetSelLength( HWND hwnd, size_t nMaxLen = 0 );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nMaxLen`

最大の長さを指定します。長さがこの値を超える場合は、この値が返されます。このパラメーターが 0 の場合、または省略した場合、長さは制限されません。複数選択の場合、戻り値がこの値より大きくなることがあります。高速ビュー モードでは、67,108,864 文字を超えて選択されている場合、この値が返されるため、このパラメーターが 0 の場合の戻り値は 0 になります。

## 戻り値

戻り値は選択テキストの長さになります。

## 例

次の例では、選択した文字の数をステータス バーに表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[80];
	swprintf_s( sz, L"%Iu characters are selected.", Editor_GetSelLength( hwndView ) );
	Editor_SetStatusW( hwndView, sz );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

EmEditor Professional Version 26.1 以上で利用できます。
