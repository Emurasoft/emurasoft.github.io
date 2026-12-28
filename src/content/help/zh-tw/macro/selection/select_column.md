# SelectColumn 方法 (Selection 物件)

在 CSV 模式中選擇指定的欄。

### \[JavaScript\]

```javascript
document.selection.SelectColumn( iColumn [, iColumn2 [, nFlags ] ] );
```

### \[VBScript\]

```vbscript
document.selection.SelectColumn iColumn [, iColumn2 [, nFlags ] ]
```

## 參數

`iColumn`

指定要選擇的第一欄以 1 為基準的索引。

`iColumn2`

可選。指定要選擇的最後一欄以 1 為基準的索引。如果指定 0 或省略，則只選擇 `iColumn` 欄。

`nFlags`

可選。指定 0 或以下值：

|     |     |
| --- | --- |
| eeNoHeadings | 選取內容排除標題。 |

## 返回值

此方法不返回值。

## 範例

### \[JavaScript\]

以下範例會選取 CSV 文件的第 1 欄和第 2 欄。

```javascript
document.selection.SelectColumn( 1, 2 );
```

## 版本

支援 EmEditor Professional 21.0 或之後的版本。
