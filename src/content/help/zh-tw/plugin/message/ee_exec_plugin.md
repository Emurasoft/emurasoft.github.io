# EE\_EXEC\_PLUGIN

執行一個指定的外掛程式。您可以明確地傳送該訊息或用 [Editor\_ExecPlugin](../macro/editor_execplugin) 內嵌函式。

```cpp
EE_EXEC_PLUGIN
wParam = (WPARAM) (EXEC_PLUGIN_INFO*) pPluginInfo;
lParam = 0;
```

## 參數

`pPluginInfo`

指標指向 [**EXEC\_PLUGIN\_INFO** 結構](../structure/exec_plugin_info)。

## 返回值

如果找到外掛程式，返回值為 S\_OK。使用 PLUGIN\_FLAG\_EXEC\_COMMAND 時，即使外掛程式的命令已停用而沒有執行任何動作，返回值也是如此。如果外掛程式沒有載入到 EmEditor 中，返回值為 E\_CANNOT\_FIND\_PLUGIN。如果指定 PLUGIN\_FLAG\_USER\_MSG 而外掛程式沒有匯出 PlugInProc 函式，返回值為 E\_NOTIMPL。如果 `EXEC_PLUGIN_INFO` 結構的 `cbSize` 成員無效，返回值為 0，並且不執行任何動作。

結果存放在 `EXEC_PLUGIN_INFO` 結構的 `nResult` 成員中。如果指定的是 PLUGIN\_FLAG\_EXEC\_COMMAND，`nResult` 為 0。如果指定 PLUGIN\_FLAG\_USER\_MSG，`nResult` 的含義取決於外掛程式。如果指定 PLUGIN\_FLAG\_QUERY\_STATUS，`nResult` 則會是下列值的組合。

| 值 | 含義 |
| --- | --- |
| STATUS\_ENABLED | 啟用外掛程式。 |
| STATUS\_LATCHED | 勾選外掛程式。 |

## 版本

支援 EmEditor Professional Version 15.5 或之後的版本。
