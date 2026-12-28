# QueryStatusByID 方法 (Editor 对象)

检索指定命令的当前状态，是否已被勾选和启用。

### \[JavaScript\]

```javascript
nStatus = editor.QueryStatusByID( nID );
```

### \[VBScript\]

```vbscript
nStatus = editor.QueryStatusByID( nID )
```

## 参数

`nID`

指定表示要查询的命令 ID 的整数。详见 **[命令参考](../../cmd/index)** 来查看可用命令列表。不是所有命令都可以或被支持。

## 返回值

返回以下值的组合。

|     |     |
| --- | --- |
| eeStatusEnabled | 命令被启用。 |
| eeStatusLatched | 命令被勾选。 |

## 示例

### \[JavaScript\]

下面的示例在换行处于打开状态时将其关闭。**不换行** 命令的 ID 是 4208。

```javascript
if( !( editor.QueryStatusByID( 4208 ) & eeStatusLatched ) ) {
	editor.ExecuteCommandByID( 4208 );
}
```

## 版本

支持 EmEditor 4.00 或之后的版本。
