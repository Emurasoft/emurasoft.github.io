# 命令 ID

EmEditor 的每個命令都有一個編號，也就是命令 ID。標頭檔 `plugin.h` 為每個編號定義了一個常數。常數的名稱以 `EEID_` 開頭。

## 在外掛程式中使用命令 ID

- [Editor\_ExecCommand](../macro/editor_execcommand) 會執行命令。
- [Editor\_QueryStatus](../macro/editor_querystatus) 會傳回命令是否可用，以及是否已開啟。

作用相同的訊息是 [EE\_EXEC\_COMMAND](../message/ee_exec_command) 和 [EE\_QUERY\_STATUS](../message/ee_query_status)。如需範例，請參閱[執行命令和巨集 (教學)](../tutorial/commands)。

## 在巨集中使用命令 ID

巨集會使用編號：`editor.ExecuteCommandByID( 4099 );` 會執行 **儲存** 命令。請參閱 [ExecuteCommandByID 方法](../../macro/editor/editor_executecommandbyid)。

## 所有命令

[命令 ID 清單](list)依類別列出所有命令。[命令參考](../../cmd/index)中每個命令的頁面也包含 ID。

```{toctree}
:maxdepth: 1
list
```
