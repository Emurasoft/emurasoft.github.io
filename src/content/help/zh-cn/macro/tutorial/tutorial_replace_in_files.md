# 在文件中替换 (教程)

要在指定路径的多个文件中替换字符串，用 [ReplaceInFiles 方法](../editor/editor_replaceinfiles)。

下面的例子演示了如何在 HTML 文件中用 `<H4> ... </H4>` 替换 `<H3> ... </H3>`。

## \[JavaScript\]

```javascript
editor.ReplaceInFiles( "<H3>(.*?)</H3>", "<H4>\\1</H4>", "C:\\web\\*.htm", eeFindReplaceRegExp | eeReplaceBackup | eeFindReplaceIgnoreFiles, eeEncodingSystemDefault, "*.bak", "C:\\Backup" );
```

## \[VBScript\]

```vbscript
editor.ReplaceInFiles "<H3>(.*?)</H3>", "<H4>\1</H4>", "C:\web\*.htm", eeFindReplaceRegExp Or eeReplaceBackup Or eeFindReplaceIgnoreFiles, eeEncodingSystemDefault, "*.bak", "C:\Backup"
```
