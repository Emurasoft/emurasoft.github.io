# Editor\_QueryStatus

指定するコマンドIDが実行可能か、またはチェックされた状態かを調べます。このインライン関数を使うか、または
[EE\_QUERY\_STATUS メッセージ](../message/ee_query_status) を直接送ることができます。

```cpp
BOOL Editor_QueryStatus( HWND hwnd, UINT nCmdID, BOOL* pbChecked );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nCmdID`

実行するコマンドの [コマンド ID](../cmdid/index) を指定します。

`pbChecked`

チェックされた状態かを示します。

## 戻り値

実行可能な状態なら 0 以外を返します。実行可能でなければ 0 を返します。

## 例

次の例では、\[記号\] がオフの場合にオンにします。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	BOOL bChecked = FALSE;
	const BOOL bEnabled = Editor_QueryStatus( hwndView, EEID_VIEW_MARKS, &bChecked );
	if( bEnabled && !bChecked ){
		Editor_ExecCommand( hwndView, EEID_VIEW_MARKS );
	}
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。
