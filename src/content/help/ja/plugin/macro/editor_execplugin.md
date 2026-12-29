# Editor\_ExecPlugin

指定するプラグインを実行します。このインライン関数を使うか、または [EE\_EXEC\_PLUGIN](../message/ee_exec_plugin) メッセージを直接送ることができます。

```cpp
HRESULT Editor_ExecPlugin( HWND hwnd, LPCWSTR pszName, LONG nFlags, WPARAM wParam, LPARAM lParam, LONG_PTR* pnResult );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pszName`

プラグインのファイル名を指定します。

`nFlags`

次の値の組み合わせを指定します。PLUGIN\_FLAG\_EXEC\_COMMAND、PLUGIN\_FLAG\_USER\_MSG、および PLUGIN\_FLAG\_QUERY\_STATUS は、どれか 1 つだけ指定する必要があります。

| 値 | 説明 |
| --- | --- |
| PLUGIN\_FLAG\_EXEC\_COMMAND | ユーザーがプラグイン コマンドを選択したかのようにプラグインを実行します。これが指定されていると、wParam と lParam パラメーターは無視されます。 |
| PLUGIN\_FLAG\_USER\_MSG | wParam と lParam パラメーターを使用して、プラグインにメッセージを送ります 。 |
| PLUGIN\_FLAG\_QUERY\_STATUS | プラグインの状態を取得します。これが指定されていると、wParam と lParam パラメーターは無視されます。 |
| PLUGIN\_FLAG\_ABSOLUTE\_PATH | pszName にはファイルへの完全パスが含まれます。このフラグが指定されていない場合は、プラグインは既定のプラグインフォルダー (EmEditor インストール フォルダーの中の PlugIns サブフォルダー) に存在する必要があります。 |

`wParam`

プラグインに送る第1パラメーターを指定します。このパラメーターの意味は各プラグインに依存します。

`lParam`

プラグインに送る第2パラメーターを指定します。このパラメーターの意味は各プラグインに依存します。

`pnResult`

結果を受け取る変数へのポインターを指定します。NULL を指定することもできます。PLUGIN\_FLAG\_EXEC\_COMMAND が指定されると、結果は 0 になります。PLUGIN\_FLAG\_USER\_MSG が指定されると、結果の意味は各プラグインに依存します。PLUGIN\_FLAG\_QUERY\_STATUS が指定されると、結果は次の値の組み合わせになります。

| 値 | 説明 |
| --- | --- |
| STATUS\_ENABLED | プラグインは有効です。 |
| STATUS\_LATCHED | プラグインはチェックされています。 |

## 戻り値

プラグインが見つかった場合、戻り値は S\_OK になります。PLUGIN\_FLAG\_EXEC\_COMMAND を指定した場合、プラグインのコマンドが無効で何も実行されなくても、S\_OK になります。プラグインが EmEditor に読み込まれていない場合、戻り値は E\_CANNOT\_FIND\_PLUGIN になります。PLUGIN\_FLAG\_USER\_MSG が指定され、プラグインが PlugInProc 関数をエクスポートしていない場合、戻り値は E\_NOTIMPL になります。

## 例

次の例では、単語数プラグインを実行します。プラグインが見つからない場合は、メッセージを表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const HRESULT hr = Editor_ExecPlugin( hwndView, L"WordCount.dll", PLUGIN_FLAG_EXEC_COMMAND, 0, 0, NULL );
	if( hr == E_CANNOT_FIND_PLUGIN ){
		MessageBoxW( hwndView, L"The plug-in is not found.", L"My Plug-in", MB_OK );
	}
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

EmEditor Professional Version 15.5 以上で利用できます。
