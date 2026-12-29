# ExecuteCommandByID 方法 (Editor 物件)

執行由一個表示命令 ID 整數標識的命令。

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID( nID );
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID nID
```

## 參數

`nID`

指定一個表示要執行的命令 ID 的整數。詳見
**[命令參考](../../cmd/index)** 來檢視可用命令清單。不是所有的命令都可用或被支援。

如需所有命令的 ID，請參閱[命令 ID 清單](../../plugin/cmdid/list)。

## 範例

### \[JavaScript\]

以下範例會依視窗的寬度分割各行。此命令的 ID 為 4379。

```javascript
document.selection.SelectAll();
editor.ExecuteCommandByID( 4379 );
```

## 版本

支援 EmEditor 4.00 或之後的版本。
