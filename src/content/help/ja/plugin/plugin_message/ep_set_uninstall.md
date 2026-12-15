# EP\_SET\_UNINSTALL

アンインストールを実行します。

```
EP_SET_UNINSTALL
hwnd = hwndParent;
wParam = (WPARAM) (LPTSTR) pszUninstallCommand;
lParam = (LPARAM) (LPTSTR) pszUninstallParam;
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

|     |     |
| --- | --- |
| UNINSTALL\_FALSE | アンインストールを実行しません。 |
| UNINSTALL\_SIMPLE\_DELETE | 単純に実行中のプラグインの DLL ファイルを削除します。 |
| UNINSTALL\_RUN\_COMMAND | 指定するコマンドを実行します。 |

TRUE (1) は UNINSTALL\_SIMPLE\_DELETE と同じ意味に、FALSE (0) は UNINSTALL\_FALSE と同じ意味になります。

## バージョン

Version 3.00 以上で利用できます。ただし、戻り値の UNINSTALL\_RUN\_COMMAND と、pszUninstallCommand パラメーターと pszUninstallParam パラメーターは、Version 6.00 以上で利用できます。
