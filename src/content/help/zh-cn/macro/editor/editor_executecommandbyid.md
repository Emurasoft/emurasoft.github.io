# ExecuteCommandByID 方法 (Editor 对象)

执行由一个表示命令 ID 整数标识的命令。

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID( nID );
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID nID
```

## 参数

`nID`

指定一个表示要执行的命令 ID 的整数。详见
**[命令参考](../../cmd/index)** 来查看可用命令列表。不是所有的命令都可用或被支持。

有关所有命令的 ID，请参阅[命令 ID 列表](../../plugin/cmdid/list)。

## 示例

### \[JavaScript\]

下面的示例按窗口宽度拆分行。此命令的 ID 是 4379。

```javascript
document.selection.SelectAll();
editor.ExecuteCommandByID( 4379 );
```

## 版本

支持 EmEditor 4.00 或之后的版本。
