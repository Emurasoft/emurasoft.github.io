# 显示结果 (教程)

宏可以通过多种方式显示结果。

| 要显示的内容 | 使用 |
| --- | --- |
| 等待用户点击的简短消息 | [`alert`](../window/window_alert) |
| 不会打断用户的简短消息 | [`status`](../window/window_status) |
| 光标附近的提示 | [`ShowTip`](../window/show_tip) |
| 列表或日志 | [`OutputBar`](../output_bar/index) |
| 要编辑或保存的文本 | [新文档](../editor/editor_newfile) |

下面的宏在输出栏中列出较长的行：

```javascript
OutputBar.Clear();
OutputBar.Visible = true;
nLines = document.GetLines();
for( y = 1; y <= nLines; y++ ) {
	n = document.GetLine( y ).length;
	if( n > 80 ) {
		OutputBar.writeln( document.FullName + "(" + y + "): " + n );
	}
}
status = "完成！";
```

在输出栏中，双击包含文件名和行号的行，即可转到文件中的相应行。

下面的宏将结果复制到剪贴板：

```javascript
clipboardData.setData( "text", document.FullName );
```
