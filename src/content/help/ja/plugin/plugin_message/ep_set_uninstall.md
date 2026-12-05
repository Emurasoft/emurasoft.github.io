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

戻り値に UNINSTALL\_RUN\_COMMAND を指定する場合、実行するファイルの完全パスを指定します。

`pszUninstallParam`

戻り値に UNINSTALL\_RUN\_COMMAND を指定する場合、実行するファイルのパラメーターを指定します。

## 戻り値

次のうちのいずれかの値を返します。

|     |     |
| --- | --- |
| UNINSTALL\_FALSE | アンインストールを実行しません。 |
| UNINSTALL\_SIMPLE\_DELETE | 単純に実行中のプラグインの DLL ファイルを削除します。 |
| UNINSTALL\_RUN\_COMMAND | 指定するコマンドを実行します。 |

TRUE を返すとアンインストールを実行します、FALSE を返すとアンインストールは実行されません。

## バージョン

Version 3.00 以上で利用できます。ただし、戻り値の UNINSTALL\_RUN\_COMMAND と、pszUninstallCommand パラメーターと pszUninstallParam パラメーターは、Version 6.00 以上で利用できます。
