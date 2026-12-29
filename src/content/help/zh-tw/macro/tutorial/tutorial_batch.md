# 一次取代多個單字 (教學)

[`BatchReplace` 方法](../selection/batch_replace)可以在一個步驟中取代兩個以上的單字。請將每一組單字新增到 [`Filters` 集合](../filters/index)：

```javascript
fs = editor.filters;
fs.AddReplace( "colour", "color" );
fs.AddReplace( "centre", "center" );
n = document.selection.BatchReplace( fs, eeReplaceAll );
status = n + " 個單字已取代。";
```

只要執行一次 **復原**，就能還原所有變更。

## 為每一組指定選項

[`AddReplace`](../filters/add_replace) 的第三個參數是該組的選項。此巨集在第一組中會區分大小寫，在第二組中則使用規則運算式：

```javascript
fs = editor.filters;
fs.AddReplace( "IT", "ICT", eeFindReplaceCase | eeFindReplaceOnlyWord );
fs.AddReplace( "(\\d+)/(\\d+)/(\\d+)", "\\3-\\1-\\2", eeFindReplaceRegExp );
document.selection.BatchReplace( fs, eeReplaceAll );
```

## 將兩個單字對調

預設情況下，EmEditor 會先在整個文件中取代第一組，然後取代第二組，依此類推。若要將兩個單字對調，所有組必須同時處理。請加上 `eeExFindMulti`：

```javascript
fs = editor.filters;
fs.AddReplace( "left", "right" );
fs.AddReplace( "right", "left" );
document.selection.BatchReplace( fs, eeReplaceAll, eeExFindMulti );
```

請參閱[批次取代全部和多項取代全部之間的區別](../../howto/search/batch_vs_bulk)。

## 使用檔案中的清單

如果單字很多，請將這些單字寫在文字檔案中。每一行依序寫上單字、Tab 和新的單字。巨集只需要檔案的路徑：

```javascript
fs = editor.filters;
fs.AddReplace( "C:\\Test\\words.txt", "", 0, eeExFindLinkFile );
document.selection.BatchReplace( fs, eeReplaceAll );
```

## 在多個檔案中取代單字

請將相同的集合用於 [`BatchReplaceInFiles` 方法](../editor/editor_batchreplaceinfiles)：

```javascript
fs = editor.filters;
fs.AddReplace( "colour", "color" );
fs.AddReplace( "centre", "center" );
n = editor.BatchReplaceInFiles( fs, "C:\\Test\\*.txt", eeReplaceBackup, 0, "", "C:\\Backup" );
alert( n );
```

指定 `eeReplaceBackup` 時，EmEditor 會將原始檔案儲存在備份資料夾中。

## 另請參閱

- [同時尋找或取代多個單字](../../howto/search/search_batch)
- [多檔取代 (教學)](tutorial_replace_in_files)
