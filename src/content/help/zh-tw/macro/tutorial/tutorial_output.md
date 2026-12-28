# 顯示結果 (教學)

巨集可以用幾種方式顯示結果。

| 要顯示的內容 | 使用 |
| --- | --- |
| 等待按一下的簡短訊息 | [`alert`](../window/window_alert) |
| 不會打斷使用者的簡短訊息 | [`status`](../window/window_status) |
| 游標附近的附註 | [`ShowTip`](../window/show_tip) |
| 清單或記錄 | [`OutputBar`](../output_bar/index) |
| 要編輯或儲存的文字 | [新文件](../editor/editor_newfile) |

此巨集會在輸出列中列出很長的行：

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

在輸出列中，按兩下包含檔案名稱和行號的行，就能移至該行。

此巨集會將結果複製到剪貼簿：

```javascript
clipboardData.setData( "text", document.FullName );
```
