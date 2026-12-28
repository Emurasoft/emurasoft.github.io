# OutputBar 对象

此对象是输出栏，宏可以在其中显示结果。要使用此对象，请写 `OutputBar`。另请参阅[显示结果 (教程)](../tutorial/tutorial_output)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`CurrentDirectory`](current_directory) | 为输出栏设置当前目录。 |
| [`Text`](text) | 在输出栏中检索整个文本。 |
| [`Visible`](visible) | 显示或隐藏输出栏。 |

## 方法

| 方法 | 说明 |
| --- | --- |
| [`Clear`](clear) | 清除输出栏的内容。 |
| [`SetFocus`](set_focus) | 把键盘焦点设置到输出栏上。 |
| [`write`](write) | 追加一个字符串到输出栏上。 |
| [`writeln`](writeln) | 追加一个字符串和一个新行到输出栏上。 |

## 示例

### \[JavaScript\]

```javascript
OutputBar.Clear();
OutputBar.writeln( "Hello!" );
OutputBar.Visible = true;
OutputBar.SetFocus();
```

### \[VBScript\]

```vbscript
OutputBar.Clear
OutputBar.writeln "Hello!"
OutputBar.Visible = True
OutputBar.SetFocus
```

## 版本

支持 EmEditor 7.00 或之后的版本。

```{toctree}
:hidden:
:maxdepth: 1
clear
current_directory
set_focus
text
visible
write
writeln
```
