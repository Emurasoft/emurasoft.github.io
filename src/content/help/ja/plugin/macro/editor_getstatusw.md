# Editor\_GetStatusW

ステータス バーに表示されている文字列をUnicodeで取得します。このインライン関数を使うか、または
[EE\_GET\_STATUSW](../message/ee_get_statusw) メッセージを直接送ることができます。

```cpp
UINT_PTR Editor_GetStatusW( HWND hwnd, LPCWSTR szStatus, UINT_PTR nBufSize );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`szStatus`

文字列を取得するバッファーを指定します。NULL を指定すると、文字列を取得するのに必要なバッファーの大きさを知ることができます。

`nBufSize`

文字列を取得するバッファーの大きさを、ヌル文字 ('\\0') を含めて文字単位で指定します。 `szStatus` が NULL の場合は 0
を指定することができます。バッファーのサイズが足りないと、文字列を取得しません。

## 戻り値

文字列を取得するのに必要なバッファーの大きさを、ヌル文字 ('\\0') を含めて文字単位で返されます。

## 例

次の例では、ステータス バーの文字列を表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[260] = { 0 };
	Editor_GetStatusW( hwndView, sz, _countof( sz ) );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。
