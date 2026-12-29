# 從巨集搜尋檔案 (教學)

[`FindInFiles` 方法](../editor/editor_findinfiles)會搜尋資料夾中的檔案。此巨集會搜尋資料夾及其子資料夾中的文字檔案，並在輸出列中顯示清單：

```javascript
n = editor.FindInFiles( "error", "C:\\Test\\*.txt", eeFindRecursive | eeFindOutput );
status = n + " 行";
```

按兩下清單中的行，即可開啟檔案。

- 若要同時搜尋其他副檔名的檔案，請以分號分隔：`"C:\\Test\\*.txt;*.log"`。
- 若要偵測每個檔案的編碼，請加上 `eeOpenDetectUTF8` 或 `eeOpenDetectAll`。
- 若要在找到 1,000 個結果後停止，請在最後一個參數中寫上上限。

## 在新文件中取得結果

如果沒有 `eeFindOutput`，結果會取代目前的文件，因此請先建立新文件。此巨集會列出所有電子郵件地址，但不包含檔案名稱：

```javascript
editor.NewFile();
editor.FindInFiles( "[\\w.+-]+@[\\w-]+\\.[\\w.]+", "C:\\Test\\*.txt", eeFindRecursive | eeFindReplaceRegExp | eeFindMatchedOnly );
```

## 在巨集中使用清單

指定 `eeFindFileNamesOnly` 時，結果的每一行都是檔案的路徑和一個冒號。此巨集會移除冒號，並開啟清單中的第一個檔案：

```javascript
editor.NewFile();
n = editor.FindInFiles( "error", "C:\\Test\\*.txt", eeFindFileNamesOnly );
if( n > 0 ) {
	strPath = document.GetLine( 1 ).replace( /:\s*$/, "" );
	editor.OpenFile( strPath, 0, eeOpenAllowNewWindow );
}
```

## 另請參閱

- [在多個檔案中尋找字串](../../howto/search/search_grep)
- [多檔取代 (教學)](tutorial_replace_in_files)
