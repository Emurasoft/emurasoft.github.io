# 從命令列執行巨集 (教學) {{win}}

批次檔或工作排程器可以啟動 EmEditor 並執行巨集。

```
EmEditor.exe /sp "C:\Test\list.txt" /mf "C:\Macros\convert.jsee"
```

- `/sp` 會啟動獨立的 EmEditor，不使用已經開啟的視窗。
- `/mf` 指定巨集。巨集會在檔案開啟之後執行。

此巨集會變更並儲存檔案，然後關閉 EmEditor：

```javascript
document.selection.Replace( "apple", "orange", eeReplaceAll );
document.Save( document.FullName );
editor.ExecuteCommandByID( 4119 );   // 全部關閉
```

最後一行會執行 [**全部關閉** 命令](../../cmd/file/exit_all)。如果沒有這一行，EmEditor 的視窗會保持開啟。

## 將值傳給巨集

在批次檔中設定環境變數：

```
set NEW_NAME=orange
EmEditor.exe /sp "C:\Test\list.txt" /mf "C:\Macros\convert.jsee"
```

巨集會使用 [`GetEnv` 方法](../shell/get_env)讀取該值：

```javascript
strNew = shell.GetEnv( "NEW_NAME" );
document.selection.Replace( "apple", strNew, eeReplaceAll );
```

## 注意

- 請不要在這類巨集中使用 `alert`、`prompt` 或 `confirm`，因為巨集會等待使用者按一下。
- 若要向批次檔回報問題，請使用 [`Stderr` 方法](../editor/stderr)。

如需所有選項，請參閱[使用命令列選項](../../howto/file/file_commandline)。
