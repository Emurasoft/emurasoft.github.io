# 运行 EmEditor 的命令 (教程)

有些命令没有对应的方法。宏可以使用命令的 ID 来运行它们：

```javascript
document.selection.SelectAll();
editor.ExecuteCommandByID( 4278 );   // 删除行末空格
```

要查找 ID 和示例，请在[命令参考](../../cmd/index)中打开该命令的页面，然后查看 **宏** 部分。

你也可以[录制宏](tutorial_record)并在录制时选择该命令，然后在 **宏** 菜单上选择 [**编辑**](../../cmd/macros/macro_edit)，查看相应的代码。

## 打开或关闭命令

像 **不换行** 这样的命令有打开和关闭两种状态。要确保命令处于打开状态，请先查看它的状态：

```javascript
if( !( editor.QueryStatusByID( 4208 ) & eeStatusLatched ) ) {
	editor.ExecuteCommandByID( 4208 );   // 不换行
}
```

如果命令处于打开状态，[`QueryStatusByID` 方法](../editor/editor_querystatusbyid)的返回值包含 `eeStatusLatched`；如果命令当前可用，则包含 `eeStatusEnabled`。

## 运行其他宏或程序

```javascript
editor.ExecuteMacro( "C:\\Macros\\Trim.jsee" );
shell.Run( "notepad.exe" );
```

请参阅 [`ExecuteMacro` 方法](../editor/editor_executemacro)和 [`Run` 方法](../shell/run)。
