# 處理 CSV (教學)

巨集可以讀取和變更 [CSV 文件的儲存格](../../howto/edit/edit_csv)。請先使用 CSV 模式：可以在執行巨集之前選擇，也可以在巨集中選擇。下面這一行會選擇清單中的第一個 CSV 格式，預設為 **逗號分隔**：

```javascript
editor.ExecuteCommandByID( 22528 );
```

以下範例使用這個文件：

```
Name,City,Sales
Anna,Berlin,120
Marco,Rome,80
John,London,95
```

## 讀取儲存格

[`GetCell` 方法](../document/getcell)的參數依序為行和欄。此巨集會加總第 3 欄的數字：

```javascript
nTotal = 0;
nLines = document.GetLines();
for( y = 2; y <= nLines; y++ ) {
	if( document.GetLine( y ) != "" ) {
		nTotal += Number( document.GetCell( y, 3, eeCellIncludeNone ) );
	}
}
alert( nTotal );
```

`eeCellIncludeNone` 會傳回不含引號和分隔符號的儲存格內容。

## 變更儲存格

```javascript
document.SetCell( 3, 2, "Rome, Italy", eeAutoQuote );
```

指定 `eeAutoQuote` 時，如果新的文字需要引號，[`SetCell` 方法](../document/setcell)就會加上引號。

## 讀取或新增整個欄

一次處理整個欄，比逐一處理儲存格更快。此巨集會在第 3 欄的右邊新增一欄，內容為銷售額的百分之 10：

```javascript
list = document.GetColumn( 3, "\n", eeCellIncludeNone ).split( "\n" );
list[0] = "Tax";
for( i = 1; i < list.length; i++ ) {
	if( list[i] != "" ) {
		list[i] = Number( list[i] ) / 10;
	}
}
document.InsertColumn( 4, list.join( "\n" ), "\n", eeAutoQuote );
```

## 排序和篩選

```javascript
document.HeadingLines = 1;
document.Sort( "3>N-", 0 );
document.Filter( "Berlin", 2, eeFindWholeString );
```

此巨集會將第一行保持在頂端，依第 3 欄的數字由大到小排序各行，並只顯示 Berlin 的行。

如需更多方法，例如 `Join`、`SplitColumn` 和 `PivotTable`，請參閱 [`Document` 物件](../document/index)和 [`Editor` 物件](../editor/index)。

若要從 CSV 文件建立 HTML 表格、Markdown 表格或 JSON，請參閱[將 CSV 文件轉換為其他格式 (教學)](tutorial_csv_convert)。
