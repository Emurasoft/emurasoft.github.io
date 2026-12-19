# MoveColumn 方法 (Document 物件)

在 CSV 模式下移動或複製指定欄。

### \[JavaScript\]

```javascript
document.MoveColumn( iColumn1, iColumn2, iColumnTo [ , nFlags ] );
```

### \[VBScript\]

```vbscript
document.MoveColumn iColumn1, iColumn2, iColumnTo [ , nFlags ]
```

## 參數

`iColumn1`

指定要移動或複製的首欄。欄號從 1 開始。

`iColumn2`

指定要移動或複製的最後一欄。

`iColumnTo`

指定要把欄移動或複製到其之前的欄。

`nFlags`

您可以指定以下值之一。如果省略，則會用 eeColumnMove。

| 值 | 含義 |
| --- | --- |
| eeColumnMove | 把從 `iColumn1` 到 `iColumn2` 的欄移動到 `iColumnTo` 的欄之前。 |
| eeColumnCopy | 把從 `iColumn1` 到 `iColumn2` 的欄複製到 `iColumnTo` 的欄之前。 |

## 範例

以下範例將欄 3 移動到最左邊。

### \[JavaScript\]

```javascript
document.MoveColumn( 3, 3, 1 );
```

### \[VBScript\]

```vbscript
document.MoveColumn 3, 3, 1
```

## 版本

支援 EmEditor Professional 19.7 或之後的版本。
