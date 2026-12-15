# ファイルから置換する (チュートリアル)

指定するパスの複数のファイルから文字列を置換するには、 [ReplaceInFiles メソッド](../editor/editor_replaceinfiles) を利用します。

この例では、HTMLファイルの `<H3> ... </H3>` を `<H4> ... </H4>` に置換します。

## \[JavaScript\]

```javascript
editor.ReplaceInFiles( "<H3>(.*?)</H3>", "<H4>\\1</H4>", "C:\\web\\*.htm", eeFindReplaceRegExp | eeReplaceBackup | eeFindReplaceIgnoreFiles, eeEncodingSystemDefault, "*.bak", "C:\\Backup" );
```

## \[VBScript\]

```vbscript
editor.ReplaceInFiles "<H3>(.*?)</H3>", "<H4>\1</H4>", "C:\web\*.htm", eeFindReplaceRegExp Or eeReplaceBackup Or eeFindReplaceIgnoreFiles, eeEncodingSystemDefault, "*.bak", "C:\Backup"
```
