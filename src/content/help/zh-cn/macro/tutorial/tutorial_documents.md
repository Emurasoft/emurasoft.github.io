# 处理所有打开的文档 (教程)

[`Documents` 集合](../documents/index)包含当前标签页群组中的所有文档。下面的宏在每个文档中替换字符串：

```javascript
nCount = 0;
docs = editor.Documents;
for( i = 1; i <= docs.Count; i++ ) {
	docs.Item( i ).Activate();
	nCount += document.selection.Replace( "apple", "orange", eeReplaceAll | eeFindReplaceCase );
}
alert( nCount + " 个字符串" );
```

[`Activate` 方法](../document/document_activate)显示该文档。调用此方法后，`document` 就是该文档。

简单的查找或替换不需要使用循环。使用 `eeFindReplaceOpenDoc` 标志，即可处理群组中的所有文档：

```javascript
document.selection.Replace( "apple", "orange", eeReplaceAll | eeFindReplaceCase | eeFindReplaceOpenDoc );
```

## 将所有文档合并为一个

```javascript
list = [];
docs = editor.Documents;
for( i = 1; i <= docs.Count; i++ ) {
	list.push( docs.Item( i ).Text );
}
editor.NewFile();
document.write( list.join( "\r\n" ) );
```

## 不编写循环

[**使用临时选项运行** 命令](../../cmd/macros/macro_run_options)可以对每个打开的文档或你添加的文件运行任何宏。
