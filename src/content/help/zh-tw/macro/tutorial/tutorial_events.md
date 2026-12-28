# 自動執行巨集 (教學)

巨集可以在發生某些事情時自動執行，例如開啟或儲存檔案時。

此巨集會刪除所有行尾的空格和 Tab：

```javascript
document.selection.Replace( "[ \\t]+$", "", eeReplaceAll | eeFindReplaceRegExp );
```

若要在每次儲存檔案時執行此巨集：

1. 在 **巨集** 功能表中選擇 **自訂**，然後開啟 [**我的巨集** 頁面](../../dlg/macro_customize/my_macros/index)。
2. 按一下 **新增**，然後選擇巨集。
3. 勾選 **在發生事件時執行**，然後按一下 **事件**。
4. 選擇 **儲存前**，然後在兩個對話方塊中按一下 **確定**。

## 實用的事件

| 事件 | 巨集執行的時機 |
| --- | --- |
| **檔案已開啟** | 開啟檔案之後 |
| **儲存前** | EmEditor 儲存檔案之前 |
| **作用中的文件已更改** | 移至其他索引標籤時 |
| **選取範圍已更改** | 選取範圍變更，並經過延遲時間之後 |
| **組態已更改** | 選擇其他組態時 |
| **已拖放檔案** | 將檔案拖放到 EmEditor 時。EmEditor 不會開啟這些檔案；巨集可以從 [`DroppedFiles` 集合](../dropped_files/index)取得檔案名稱。 |

## 只對部分檔案執行巨集

先檢查名稱或組態：

```javascript
if( /\.txt$/i.test( document.Name ) ) {
	document.selection.Replace( "[ \\t]+$", "", eeReplaceAll | eeFindReplaceRegExp );
}
```

## 注意

- 請讓這類巨集保持簡短，因為 EmEditor 會等待它們結束。
- 在事件發生時執行的巨集，不應使用 `alert` 顯示訊息。請改用 `status`。
- 若要在不執行這些巨集的情況下啟動 EmEditor，請使用 `/ne` [命令列選項](../../howto/file/file_commandline)。
