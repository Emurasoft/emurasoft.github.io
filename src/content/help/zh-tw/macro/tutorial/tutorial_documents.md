# 處理所有開啟的文件 (教學)

[`Documents` 集合](../documents/index)包含目前索引標籤群組中的所有文件。此巨集會在每個文件中取代字串：

```javascript
nCount = 0;
docs = editor.Documents;
for( i = 1; i <= docs.Count; i++ ) {
	docs.Item( i ).Activate();
	nCount += document.selection.Replace( "apple", "orange", eeReplaceAll | eeFindReplaceCase );
}
alert( nCount + " 個字串" );
```

[`Activate` 方法](../document/document_activate)會顯示該文件。執行此方法之後，`document` 就是這個文件。

如果只是簡單的搜尋或取代，則不需要迴圈。`eeFindReplaceOpenDoc` 旗標會對群組中的所有文件執行操作：

```javascript
document.selection.Replace( "apple", "orange", eeReplaceAll | eeFindReplaceCase | eeFindReplaceOpenDoc );
```

## 將所有文件合併為一個

```javascript
list = [];
docs = editor.Documents;
for( i = 1; i <= docs.Count; i++ ) {
	list.push( docs.Item( i ).Text );
}
editor.NewFile();
document.write( list.join( "\r\n" ) );
```

## 不撰寫迴圈

[**使用暫時選項執行** 命令](../../cmd/macros/macro_run_options)可以對每個開啟的文件，或您新增的檔案執行任何巨集。
