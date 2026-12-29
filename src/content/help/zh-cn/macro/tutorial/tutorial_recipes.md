# 实用的简短宏 (教程)

你可以直接使用这些宏，也可以在此基础上编写自己的宏。要使用某个宏，请将它复制到新文档，以 `.jsee` 扩展名保存，然后选择 **宏** 菜单上的 [**设为当前宏**](../../cmd/macros/macro_select_this)。接着即可[运行宏](tutorial_run)。

## 删除多余的空格和空行

下面的宏删除行末的空格，并且在段落之间只保留一个空行：

```javascript
document.selection.Replace( "[ \\t]+$", "", eeReplaceAll | eeFindReplaceRegExp );
document.selection.Replace( "^\\n(?=\\n)", "", eeReplaceAll | eeFindReplaceRegExp );
```

## 在每行两侧加上引号

下面的宏生成可用于程序或 SQL 的列表：

```javascript
document.selection.Replace( "^(.+)$", "'\\1',", eeReplaceAll | eeFindReplaceRegExp );
```

## 统计单词的出现次数

下面的宏统计光标处的单词在整个文档中出现的次数：

```javascript
if( document.selection.IsEmpty ) {
	document.selection.SelectWord();
}
str = document.selection.Text;
n = document.selection.Find( str, eeFindCount | eeFindReplaceOnlyWord );
alert( str + ": " + n );
```

## 计算数字的总和

下面的宏计算所选行或所选列中数字的总和：

```javascript
alert( "总和：" + document.selection.Sum + "\r\n平均值：" + document.selection.Average );
```

## 插入日期

下面的宏以 2026-01-31 的格式插入日期：

```javascript
d = new Date();
m = d.getMonth() + 1;
day = d.getDate();
document.write( d.getFullYear() + "-" + ( m < 10 ? "0" : "" ) + m + "-" + ( day < 10 ? "0" : "" ) + day );
```

## 插入文件名

下面的宏插入不带扩展名的文件名：

```javascript
document.write( document.Name.replace( /\.[^.]*$/, "" ) );
```

## 在所选文本两侧加上 HTML 标签

```javascript
str = prompt( "标签：", "b" );
if( str != "" ) {
	document.selection.Text = "<" + str + ">" + document.selection.Text + "</" + str + ">";
}
```

## 将所有匹配的字符串复制到新文档

下面的宏列出文档中的所有网址：

```javascript
document.selection.Find( "https?://[^\\s\"'<>)]+", eeFindExtract | eeFindReplaceRegExp | eeFindMatchedOnly );
```

## 另请参阅

- [查找合适的方法 (教程)](tutorial_tasks)
- [为宏创建工具栏按钮 (教程)](tutorial_toolbar)
- [处理日期和时间 (教程)](tutorial_date)
- [处理数字 (教程)](tutorial_numbers)
