# 自动运行宏 (教程)

宏可以在发生某些事件时自动运行，例如打开或保存文件时。

下面的宏删除所有行末尾的空格和制表符：

```javascript
document.selection.Replace( "[ \\t]+$", "", eeReplaceAll | eeFindReplaceRegExp );
```

要在每次保存文件时运行它：

1. 在 **宏** 菜单上选择 **自定义**，然后打开 [**我的宏** 页面](../../dlg/macro_customize/my_macros/index)。
2. 点击 **添加**，然后选择该宏。
3. 选择 **在发生事件时运行**，然后点击 **事件**。
4. 选择 **保存前**，然后在两个对话框中点击 **确定**。

## 常用事件

| 事件 | 宏运行的时间 |
| --- | --- |
| **文件已打开** | 打开文件后 |
| **保存前** | EmEditor 保存文件之前 |
| **活动文档已更改** | 切换到其他标签页时 |
| **选定区域已更改** | 选区发生变化，并经过延迟时间后 |
| **配置已更改** | 选择其他配置时 |
| **文件已拖放** | 将文件拖放到 EmEditor 上时。EmEditor 不会打开这些文件，宏可以从 [`DroppedFiles` 集合](../dropped_files/index)中获取文件名。 |

## 只对某些文件运行宏

先检查文件名或配置：

```javascript
if( /\.txt$/i.test( document.Name ) ) {
	document.selection.Replace( "[ \\t]+$", "", eeReplaceAll | eeFindReplaceRegExp );
}
```

## 注意

- 这类宏应尽量简短，因为 EmEditor 会等待它们结束。
- 由事件触发的宏不应使用 `alert` 显示消息。请改用 `status`。
- 要在启动 EmEditor 时不运行这些宏，请使用 `/ne` [命令行选项](../../howto/file/file_commandline)。
