# Editor\_UpdateToolbar

指定するコマンドIDのツールバーの状態を更新します。このインライン関数を使うか、または
[EE\_UPDATE\_TOOLBAR メッセージ](../message/ee_update_toolbar) を直接送ることができます。

```cpp
void Editor_UpdateToolbar( HWND hwnd, UINT nCmdID );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nCmdID`

ボタンのコマンド ID を指定します。EmEditor はこの値にかかわらず、すべてのツール バー ボタンの状態を更新します。

## 戻り値

戻り値は利用されません。

## 例

次の例では、プラグインを、オンとオフを切り替えるコマンドにします。状態を変更した後、EmEditor が `QueryStatus` をもう一度呼び出し、ボタンを更新します。

```cpp
static bool s_bOn = false;

void CMyFrame::OnCommand( HWND hwndView )
{
	s_bOn = !s_bOn;
	Editor_UpdateToolbar( hwndView, EEGetCmdID() );
}

BOOL CMyFrame::QueryStatus( HWND hwndView, LPBOOL pbChecked )
{
	*pbChecked = s_bOn;
	return TRUE;
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。
