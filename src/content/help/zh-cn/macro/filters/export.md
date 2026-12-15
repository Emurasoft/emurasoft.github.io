# Export 方法 (Filters 集合)

把集合导出到 TSV 文件中。

### \[JavaScript\]

```javascript
list.Export( strFileName );
```

### \[VBScript\]

```vbscript
list.Export strFileName
```

## 参数

`strFileName`

指定包括 TSV 文件的完整路径的文件名。

## 备注

该文件包含每个筛选的 Enabled、Value、Column、Flags、Begin 和 End 属性。不会导出 ExFlags 和 Replace 属性。如果集合为空，会出现错误。

## 示例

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

支持 EmEditor 16.0 或之后的版本。
