# 多檔取代 (教程)

要在指定路徑的多個檔案中取代字串，用 [ReplaceInFiles 方法](../editor/editor_replaceinfiles)。

下面的例子演示了如何在 HTML 檔案中用 `<H4> ... </H4>` 取代 `<H3> ... </H3>`。

## \[JavaScript\]

```javascript
editor.ReplaceInFiles( "<H3>(.*?)</H3>", "<H4>\\1</H4>", "C:\\web\\*.htm", eeFindReplaceRegExp | eeReplaceBackup | eeFindReplaceIgnoreFiles, eeEncodingSystemDefault, "*.bak", "C:\\Backup" );
```

## \[VBScript\]

```vbscript
editor.ReplaceInFiles "<H3>(.*?)</H3>", "<H4>\1</H4>", "C:\web\*.htm", eeFindReplaceRegExp Or eeReplaceBackup Or eeFindReplaceIgnoreFiles, eeEncodingSystemDefault, "*.bak", "C:\Backup"
```
