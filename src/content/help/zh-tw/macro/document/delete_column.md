# DeleteColumn 方法 (Document 對象)

刪除 CSV 模式中指定的欄。

### \[JavaScript\]

```javascript
document.DeleteColumn( iColumn1, [ iColumn2 ] );
```

### \[VBScript\]

```vbscript
document.DeleteColumn iColumn1, [ iColumn2 ]
```

## 參數

`iColumn1`

指定要刪除的第一欄。欄號從 1 開始。

`iColumn2`

指定要刪除的最後一欄。如果省略，只有 `iColumn1` 指定的欄會被刪除。

## 範例

以下範例會刪除第 3 到 5 欄。

### \[JavaScript\]

```javascript
document.DeleteColumn( 3, 5 );
```

### \[VBScript\]

```vbscript
document.DeleteColumn 3, 5
```

## 版本

支援 EmEditor Professional 21.0 或之後的版本。
