# close 方法 (Window 物件)

執行 [**關閉** 命令](../../cmd/file/app_exit)。

### \[JavaScript\]

```javascript
close();
```

### \[VBScript\]

```vbscript
close
```

## 備註

此方法會關閉目前的文件。如果它是最後一個文件，視窗是否也會關閉，取決於 [**視窗** 頁面](../../dlg/customize/window/index)上的 **選擇[關閉]命令時不關閉最後一個文件**。

若要關閉所有文件和 EmEditor，請使用 `editor.ExecuteCommandByID( 4119 );` 執行 [**全部關閉** 命令](../../cmd/file/exit_all)。

如果 Window 物件不是 EmEditor 視窗，會發生錯誤。

## 版本

支援 EmEditor 4.00 或之後的版本。
