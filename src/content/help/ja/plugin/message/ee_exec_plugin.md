# EE\_EXEC\_PLUGIN

指定するプラグインを実行します。このメッセージを直接送るか、または
[Editor\_ExecPlugin インライン関数](../macro/editor_execplugin) を使うことができます。

```cpp
EE_EXEC_PLUGIN
wParam = (WPARAM) (EXEC_PLUGIN_INFO*) pPluginInfo;
lParam = 0;
```

## パラメーター

`pPluginInfo`

[EXEC\_PLUGIN\_INFO 構造体](../structure/exec_plugin_info) へのポインターを指定します。

## 戻り値

プラグインが見つかった場合、戻り値は S\_OK になります。PLUGIN\_FLAG\_EXEC\_COMMAND を指定した場合、プラグインのコマンドが無効で何も実行されなくても、S\_OK になります。プラグインが EmEditor に読み込まれていない場合、戻り値は E\_CANNOT\_FIND\_PLUGIN になります。PLUGIN\_FLAG\_USER\_MSG が指定され、プラグインが PlugInProc 関数をエクスポートしていない場合、戻り値は E\_NOTIMPL になります。`EXEC_PLUGIN_INFO` 構造体の `cbSize` フィールドが正しくない場合、戻り値は 0 になり、何も実行されません。

結果は `EXEC_PLUGIN_INFO` 構造体の `nResult` フィールドに格納されます。PLUGIN\_FLAG\_EXEC\_COMMAND が指定されると、`nResult` は 0 になります。PLUGIN\_FLAG\_USER\_MSG が指定されると、`nResult` の意味は各プラグインに依存します。PLUGIN\_FLAG\_QUERY\_STATUS が指定されると、`nResult` は次の値の組み合わせになります。

| 値 | 説明 |
| --- | --- |
| STATUS\_ENABLED | プラグインは有効です。 |
| STATUS\_LATCHED | プラグインはチェックされています。 |

## バージョン

EmEditor Professional Version 15.5 以上で利用できます。
