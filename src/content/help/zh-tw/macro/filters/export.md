# Export 方法 (Filters 集合)

把集合匯出到 TSV 檔案中。

### \[JavaScript\]

```javascript
list.Export( strFileName );
```

### \[VBScript\]

```vbscript
list.Export strFileName
```

## 參數

`strFileName`

指定包括 TSV 檔案的完整路徑的檔案名稱。

## 備註

檔案包含每個篩選的 Enabled、Value、Column、Flags、Begin 和 End 屬性。不會匯出 ExFlags 和 Replace 屬性。如果集合為空，會出現錯誤。

## 範例

### \[JavaScript\]

```javascript
var filters = document.filters;
if( filters.Count > 0 ) {
filters.Export( "E:\\Test\\filter.tsv" );
}
```

### \[VBScript\]

```vbscript
Set filters = document.filters
If filters.Count > 0 Then
filters.Export "E:\Test\filter.tsv"
End If
```

## 版本

支援 EmEditor 16.0 或之後的版本。
