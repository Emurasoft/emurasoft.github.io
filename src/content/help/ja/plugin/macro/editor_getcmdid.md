# Editor\_GetCmdID

プラグインのコマンドIDを取得します。このインライン関数を使うか、または [EE\_GET\_CMD\_ID](../message/ee_get_cmd_id) メッセージを直接送ることができます。

```cpp
UINT Editor_GetCmdID( HWND hwnd, HINSTANCE hInstance );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`hInstance`

プラグインのインスタンス ハンドルを指定します。

## 戻り値

このプラグインを実行するためのコマンドIDを返します。

## 例

次の例では、\[プラグイン\] メニューでのプラグインの位置を表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT nID = Editor_GetCmdID( hwndView, EEGetInstanceHandle() );
	WCHAR sz[80];
	swprintf_s( sz, L"The command ID is %u. This is plug-in %u.", nID, nID - EEID_PLUG_IN1 + 1 );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。
