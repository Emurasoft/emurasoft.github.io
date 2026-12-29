# Editor\_ExecCommand

指定するコマンドIDを実行します。このインライン関数を使うか、または [EE\_EXEC\_COMMAND](../message/ee_exec_command) メッセージを直接送ることができます。

```cpp
BOOL Editor_ExecCommand( HWND hwnd, UINT nCmdID );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nCmdID`

実行するコマンドの [コマンド ID](../cmdid/index) を指定します。

## 戻り値

戻り値は利用されません。

## 例

次の例では、カーソルのある行を複製し、複製した行を大文字に変換します。コマンドの ID については、[コマンド ID](../cmdid/index)を参照してください。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_ExecCommand( hwndView, EEID_DUPLICATE_LINE );
	Editor_ExecCommand( hwndView, EEID_DOWN );
	Editor_ExecCommand( hwndView, EEID_SELECT_LINE );
	Editor_ExecCommand( hwndView, EEID_MAKE_UPPER );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。
