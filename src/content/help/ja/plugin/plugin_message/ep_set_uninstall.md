# EP\_SET\_UNINSTALL

アンインストールを実行します。

```
EP_SET_UNINSTALL
hwnd = hwndParent;
wParam = (WPARAM) (LPWSTR) pszUninstallCommand;
lParam = (LPARAM) (LPWSTR) pszUninstallParam;
```

## パラメーター

`hwndParent`

プラグインの設定ダイアログ ボックスのウィンドウ ハンドルが格納されています。

`pszUninstallCommand`

戻り値に UNINSTALL\_RUN\_COMMAND を指定する場合に実行するファイルの完全パスを受け取る、MAX\_PATH 文字のバッファーへのポインターが格納されています。

`pszUninstallParam`

戻り値に UNINSTALL\_RUN\_COMMAND を指定する場合に実行するファイルのパラメーターを受け取る、MAX\_PATH 文字のバッファーへのポインターが格納されています。

## 戻り値

次のうちのいずれかの値を返します。

| 値 | 説明 |
| --- | --- |
| UNINSTALL\_FALSE | アンインストールを実行しません。 |
| UNINSTALL\_SIMPLE\_DELETE | 単純に実行中のプラグインの DLL ファイルを削除します。 |
| UNINSTALL\_RUN\_COMMAND | 指定するコマンドを実行します。 |

TRUE (1) は UNINSTALL\_SIMPLE\_DELETE と同じ意味に、FALSE (0) は UNINSTALL\_FALSE と同じ意味になります。

## 解説

戻り値が UNINSTALL\_FALSE 以外の場合、EmEditor は、[EVENT\_CLOSE](../event/index) イベントを送ってプラグインを解放してから、DLL ファイルを削除するか、コマンドを実行します。

[フレームワーク](../framework/index)を使用する場合は、このメッセージが届くと、クラスの関数 `SetUninstall` が呼び出されます。

## 例

次の例では、ユーザーに確認してからプラグインの設定を削除し、DLL ファイルの削除は EmEditor に任せます。

```cpp
BOOL CMyFrame::QueryUninstall( HWND hDlg )
{
	return TRUE;
}

BOOL CMyFrame::SetUninstall( HWND hDlg, LPWSTR pszUninstallCommand, LPWSTR pszUninstallParam )
{
	if( MessageBoxW( hDlg, L"Uninstall My Plug-in?", L"My Plug-in", MB_YESNO ) != IDYES )  return UNINSTALL_FALSE;
	EraseProfile();   // 設定を削除する
	return UNINSTALL_SIMPLE_DELETE;   // DLL は EmEditor が削除する
}
```

## バージョン

Version 3.00 以上で利用できます。ただし、戻り値の UNINSTALL\_RUN\_COMMAND と、pszUninstallCommand パラメーターと pszUninstallParam パラメーターは、Version 6.00 以上で利用できます。
