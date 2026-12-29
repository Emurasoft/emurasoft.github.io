# Format 方法 (Selection 物件)

插入或刪除選定內容中的新行。

### \[JavaScript\]

```javascript
document.selection.Format( nFlags );
```

### \[VBScript\]

```vbscript
document.selection.Format nFlags
```

## 參數

`nFlags`

指定下列值之一:

|     |     |
| --- | --- |
| eeFormatInsertNL | 在選區的換行處插入換行符。 |
| eeFormatDeleteNL | 在選區的換行處移除換行符。 |
| eeFormatSplitLines | 透過插入新行並刪除尾隨空白來分割行 (適用於 EmEditor 4.10 或之後的版本) 。 |
| eeFormatJoinLines | 透過移除換行符並在每行末尾插入空白來合併行 (適用於 EmEditor 4.10 或之後的版本) 。 |

## 範例

### \[JavaScript\]

以下範例會將所有行合併為一行。

```javascript
document.selection.SelectAll();
document.selection.Format( eeFormatJoinLines );
```

## 版本

支援 EmEditor 4.00 或之後的版本。
