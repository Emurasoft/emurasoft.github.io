# 一次替换多个单词 (教程)

[`BatchReplace` 方法](../selection/batch_replace)可以一次替换两个或更多单词。请将每一对单词添加到 [`Filters` 集合](../filters/index)：

```javascript
fs = editor.filters;
fs.AddReplace( "colour", "color" );
fs.AddReplace( "centre", "center" );
n = document.selection.BatchReplace( fs, eeReplaceAll );
status = "已替换 " + n + " 个单词。";
```

只需执行一次 **撤消**，即可还原所有更改。

## 为每一对单词指定选项

[`AddReplace`](../filters/add_replace) 的第三个参数是这一对单词的选项。下面的宏对第一对单词匹配大小写，对第二对使用正则表达式：

```javascript
fs = editor.filters;
fs.AddReplace( "IT", "ICT", eeFindReplaceCase | eeFindReplaceOnlyWord );
fs.AddReplace( "(\\d+)/(\\d+)/(\\d+)", "\\3-\\1-\\2", eeFindReplaceRegExp );
document.selection.BatchReplace( fs, eeReplaceAll );
```

## 互换两个单词

默认情况下，EmEditor 先在整个文档中替换第一对单词，再替换第二对，依此类推。要互换两个单词，必须同时处理所有的单词对。请添加 `eeExFindMulti`：

```javascript
fs = editor.filters;
fs.AddReplace( "left", "right" );
fs.AddReplace( "right", "left" );
document.selection.BatchReplace( fs, eeReplaceAll, eeExFindMulti );
```

请参阅[批处理替换全部和多项替换全部之间的区别](../../howto/search/batch_vs_bulk)。

## 使用文件中的列表

如果单词很多，请将它们写在文本文件中。每行依次包含单词、制表符和新的单词。这样，宏只需要该文件的路径：

```javascript
fs = editor.filters;
fs.AddReplace( "C:\\Test\\words.txt", "", 0, eeExFindLinkFile );
document.selection.BatchReplace( fs, eeReplaceAll );
```

## 在多个文件中替换单词

将同样的集合用于 [`BatchReplaceInFiles` 方法](../editor/editor_batchreplaceinfiles)：

```javascript
fs = editor.filters;
fs.AddReplace( "colour", "color" );
fs.AddReplace( "centre", "center" );
n = editor.BatchReplaceInFiles( fs, "C:\\Test\\*.txt", eeReplaceBackup, 0, "", "C:\\Backup" );
alert( n );
```

使用 `eeReplaceBackup` 时，EmEditor 会将原始文件保存在备份文件夹中。

## 另请参阅

- [一次查找或替换多个单词](../../howto/search/search_batch)
- [在文件中替换 (教程)](tutorial_replace_in_files)
