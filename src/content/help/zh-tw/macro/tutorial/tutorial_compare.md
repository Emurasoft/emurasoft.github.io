# 比較文件 (教學)

[`Compare` 方法](../editor/compare)會比較兩個開啟的文件。必須啟用索引標籤。`":1"` 是群組中的第一個文件，`":2"` 是第二個文件：

```javascript
n = editor.Compare( eeCompareQuality3 | eeCompareTileVert | eeCompareQuiet, ":1", ":2" );
if( n == eeMatched ) {
	alert( "兩個文件相同。" );
}
```

如果文件不同，EmEditor 會並排顯示兩個文件，並以色彩標示差異。您也可以寫上文件的名稱，例如 `"old.txt"`。指定 `eeCompareQuiet` 時，EmEditor 不會顯示自己的訊息。

## 比較兩個檔案

此巨集會開啟並比較兩個檔案，同時忽略行尾的空格：

```javascript
editor.OpenFile( "C:\\Test\\old.txt", 0, eeOpenAllowNewWindow );
editor.OpenFile( "C:\\Test\\new.txt", 0, eeOpenAllowNewWindow );
editor.Compare( eeCompareQuality3 | eeCompareTileVert | eeIgnoreTrailingSpaces, "C:\\Test\\old.txt", "C:\\Test\\new.txt" );
```

如果文件只有忽略的部分不同，`Compare` 會傳回 `eeMatchedIgnored`，而不是 `eeMatched`。

## 只查看兩個文件是否相同

指定 `eeCompareQuick` 時，EmEditor 不會顯示差異：

```javascript
n = editor.Compare( eeCompareQuick | eeCompareQuiet, ":1", ":2" );
alert( n == eeMatched ? "相同" : "不同" );
```

## 儲存報告

此巨集只會儲存不同的行，然後結束比較：

```javascript
editor.Compare( eeCompareQuality3 | eeCompareGenerateReport | eeCompareReportDiffOnly | eeCompareResetAfter, ":1", ":2", "C:\\Test\\report.txt" );
```

## 結束比較

```javascript
editor.Compare( eeCompareReset, ":1", ":2" );
```

## 另請參閱

- [比較兩個文件](../../howto/edit/edit_compare)
- [處理所有開啟的文件 (教學)](tutorial_documents)
