# Editor\_GetActiveString

マウス ポインターの位置にあるアクティブな文字列 (URL やメール アドレスなど) を取得します。アクティブな文字列がない場合、または高速ビュー モードの場合は、空の文字列になります。このインライン関数を使うか、または [EE\_GET\_ACTIVE\_STRING](../message/ee_get_active_string) メッセージを直接送ることができます。

```cpp
int Editor_GetActiveString( HWND hwnd, ACTIVE_STRING_INFO* pInfo );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pInfo`

[ACTIVE\_STRING\_INFO](../structure/active_string_info) 構造体へのポインターを指定します。

## 戻り値

アクティブな文字列を取得するために必要なバッファーのサイズを、終端のヌル文字を含めて文字単位で返します。

## 例

次の例では、マウス ポインターの位置にあるリンクを表示します。マウス ポインターをリンクの上に置いたまま、ショートカット キーで実行してください。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[1024] = { 0 };
	ACTIVE_STRING_INFO asi = { 0 };
	asi.cbSize = sizeof( asi );
	asi.pBuf = sz;
	asi.cchBuf = _countof( sz );
	Editor_GetActiveString( hwndView, &asi );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 16.9 以上で利用できます。
