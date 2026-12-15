# EXEC\_PLUGIN\_INFO

[EE\_EXEC\_PLUGIN](../message/ee_filter) メッセージで使用します。

```cpp
typedef struct _EXEC_PLUGIN_INFO {
	UINT cbSize;
	LONG nFlags;
	LPCWSTR pszName;
	WPARAM wParam;
	LPARAM lParam;
	LONG_PTR nResult;
} EXEC_PLUGIN_INFO;
```

## フィールド

`cbSize`

この構造体のサイズ、sizeof( EXEC\_PLUGIN\_INFO ) を指定します。

`pszName`

プラグインのファイル名を指定します。

`nFlags`

次の値の組み合わせを指定します。PLUGIN\_FLAG\_EXEC\_COMMAND、PLUGIN\_FLAG\_USER\_MSG、および PLUGIN\_FLAG\_QUERY\_STATUSは、どれか 1 つだけ指定する必要があります。

|     |     |
| --- | --- |
| PLUGIN\_FLAG\_EXEC\_COMMAND | ユーザーがプラグイン コマンドを選択したかのようにプラグインを実行します。これが指定されていると、wParam と lParam パラメーターは無視されます。 |
| PLUGIN\_FLAG\_USER\_MSG | wParam と lParam パラメーターを使用して、プラグインにメッセージを送ります 。 |
| PLUGIN\_FLAG\_QUERY\_STATUS | プラグインの状態を取得します。これが指定されていると、wParam と lParam パラメーターは無視されます。 |
| PLUGIN\_FLAG\_ABSOLUTE\_PATH | pszName にはファイルへの完全パスが含まれます。このフラグが指定されていない場合は、プラグインは既定のプラグインフォルダー (EmEditor インストール フォルダーの中の PlugIns サブフォルダー) に存在する必要があります。 |

`wParam`

プラグインに送る第1パラメーターを指定します。このパラメーターの意味は各プラグインに依存します。

`lParam`

プラグインに送る第2パラメーターを指定します。このパラメーターの意味は各プラグインに依存します。

`nResult`

結果を受け取ります。PLUGIN\_FLAG\_USER\_MSG が指定されている場合、プラグインが返した値です。PLUGIN\_FLAG\_QUERY\_STATUS が指定されている場合、次の値の組み合わせです。それ以外の場合は 0 です。

|     |     |
| --- | --- |
| STATUS\_ENABLED | プラグイン コマンドが有効です。 |
| STATUS\_LATCHED | プラグイン コマンドがチェックされています。 |

## バージョン

EmEditor Professional Version 15.5 以上で利用できます。
