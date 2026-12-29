# Editor\_GetStatusW

ステータス バーに最後に表示されたメッセージを、Unicode 文字列で取得します。EmEditor がファイルを開いた後に表示するファイルのサイズと行数は取得されません。このインライン関数を使うか、または [EE\_GET\_STATUSW](../message/ee_get_statusw) メッセージを直接送ることができます。

```cpp
UINT_PTR Editor_GetStatusW( HWND hwnd, LPCWSTR szStatus, UINT_PTR nBufSize );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nBufSize`

文字列を取得するバッファーの大きさを、ヌル文字 ('\\0') を含めて文字単位で指定します。 `szStatus` が NULL の場合は 0
を指定することができます。バッファーのサイズが足りないと、文字列を取得しません。

`szStatus`

文字列を取得するバッファーを指定します。NULL を指定すると、文字列を取得するのに必要なバッファーの大きさを知ることができます。

## 戻り値

文字列を取得するのに必要なバッファーの大きさを、ヌル文字 ('\\0') を含めて文字単位で返します。ステータス バーが非表示の場合、戻り値は 0 になります。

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
