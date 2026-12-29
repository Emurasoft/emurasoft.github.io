# 用宏在文件中查找 (教程)

[`FindInFiles` 方法](../editor/editor_findinfiles)在文件夹的文件中查找字符串。下面的宏在文件夹及其子文件夹的文本文件中查找，并在输出栏中显示列表：

```javascript
n = editor.FindInFiles( "error", "C:\\Test\\*.txt", eeFindRecursive | eeFindOutput );
status = n + " 行";
```

双击列表中的某一行，即可打开相应的文件。

- 如果还要查找其他扩展名的文件，请用分号隔开：`"C:\\Test\\*.txt;*.log"`。
- 要检测每个文件的编码，请添加 `eeOpenDetectUTF8` 或 `eeOpenDetectAll`。
- 要在找到 1,000 个结果后停止，请在最后一个参数中写上这个上限。

## 将结果写入新文档

如果不使用 `eeFindOutput`，结果会取代当前文档。因此，请先新建文档。下面的宏列出所有电子邮件地址，不包括文件名：

```javascript
editor.NewFile();
editor.FindInFiles( "[\\w.+-]+@[\\w-]+\\.[\\w.]+", "C:\\Test\\*.txt", eeFindRecursive | eeFindReplaceRegExp | eeFindMatchedOnly );
```

## 在宏中使用列表

使用 `eeFindFileNamesOnly` 时，结果的每一行都是文件的路径和一个冒号。下面的宏删除冒号，并打开列表中的第一个文件：

```javascript
editor.NewFile();
n = editor.FindInFiles( "error", "C:\\Test\\*.txt", eeFindFileNamesOnly );
if( n > 0 ) {
	strPath = document.GetLine( 1 ).replace( /:\s*$/, "" );
	editor.OpenFile( strPath, 0, eeOpenAllowNewWindow );
}
```

## 另请参阅

- [在多个文件中查找字符串](../../howto/search/search_grep)
- [在文件中替换 (教程)](tutorial_replace_in_files)
