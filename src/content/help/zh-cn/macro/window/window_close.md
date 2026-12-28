# close 方法 (Window 对象)

运行 [**关闭** 命令](../../cmd/file/app_exit)。

### \[JavaScript\]

```javascript
close();
```

### \[VBScript\]

```vbscript
close
```

## 备注

此方法关闭当前文档。如果它是最后一个文档，则窗口是否也会关闭取决于 [**窗口** 页面](../../dlg/customize/window/index)上的 **选择“关闭”命令时不关闭最后一个文档**。

要关闭所有文档和 EmEditor，请使用 `editor.ExecuteCommandByID( 4119 );` 运行 [**全部关闭** 命令](../../cmd/file/exit_all)。

如果 Window 对象不是 EmEditor 窗口，则会发生错误。

## 版本

支持 EmEditor 4.00 或之后的版本。
