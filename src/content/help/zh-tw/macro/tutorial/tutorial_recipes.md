# 實用的簡短巨集 (教學)

您可以直接使用這些巨集，也可以用它們作為自己巨集的起點。若要使用，請將巨集複製到新文件，以副檔名 `.jsee` 儲存，然後在 **巨集** 功能表中選擇 [**選擇目前的檔案**](../../cmd/macros/macro_select_this)。接著[執行巨集](tutorial_run)。

## 移除多餘的空格和空行

此巨集會移除行尾的空格，並在段落之間只保留一個空行：

```javascript
document.selection.Replace( "[ \\t]+$", "", eeReplaceAll | eeFindReplaceRegExp );
document.selection.Replace( "^\\n(?=\\n)", "", eeReplaceAll | eeFindReplaceRegExp );
```

## 在每一行的前後加上引號

此巨集會建立可用於程式或 SQL 的清單：

```javascript
document.selection.Replace( "^(.+)$", "'\\1',", eeReplaceAll | eeFindReplaceRegExp );
```

## 計算單字的次數

此巨集會計算游標處的單字在整個文件中出現的次數：

```javascript
if( document.selection.IsEmpty ) {
	document.selection.SelectWord();
}
str = document.selection.Text;
n = document.selection.Find( str, eeFindCount | eeFindReplaceOnlyWord );
alert( str + ": " + n );
```

## 加總數字

此巨集會加總選取的行或選取的欄中的數字：

```javascript
alert( "總和：" + document.selection.Sum + "\r\n平均值：" + document.selection.Average );
```

## 插入日期

此巨集會以 2026-01-31 的格式插入日期：

```javascript
d = new Date();
m = d.getMonth() + 1;
day = d.getDate();
document.write( d.getFullYear() + "-" + ( m < 10 ? "0" : "" ) + m + "-" + ( day < 10 ? "0" : "" ) + day );
```

## 插入檔案名稱

此巨集會插入不含副檔名的檔案名稱：

```javascript
document.write( document.Name.replace( /\.[^.]*$/, "" ) );
```

## 將選取的文字放在 HTML 標籤中

```javascript
str = prompt( "標籤：", "b" );
if( str != "" ) {
	document.selection.Text = "<" + str + ">" + document.selection.Text + "</" + str + ">";
}
```

## 將每個符合的字串複製到新文件

此巨集會列出文件中的所有網址：

```javascript
document.selection.Find( "https?://[^\\s\"'<>)]+", eeFindExtract | eeFindReplaceRegExp | eeFindMatchedOnly );
```

## 另請參閱

- [尋找合適的方法 (教學)](tutorial_tasks)
- [為巨集製作工具列按鈕 (教學)](tutorial_toolbar)
- [處理日期和時間 (教學)](tutorial_date)
- [處理數字 (教學)](tutorial_numbers)
