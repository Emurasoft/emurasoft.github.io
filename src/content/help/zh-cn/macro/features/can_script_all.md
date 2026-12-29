# 能在 EmEditor 中定义大部分操作 (功能)

你在 EmEditor 中进行的操作，宏几乎都能完成。宏使用 EmEditor 的文档对象模型 (DOM)，它提供了数十个对象以及数百个属性和方法：

| 对象 | 宏可以用它完成的操作 |
| --- | --- |
| [`Selection`](../selection/index) | 读取、更改、查找和替换文本，以及移动光标 |
| [`Document`](../document/index) | 读取行和单元格，以及排序、筛选和保存 |
| [`Editor`](../editor/index) | 打开文件、比较文档、在文件中查找，以及运行命令 |
| [`Window`](../window/index) | 显示消息和菜单，以及滚动 |
| [`Config`](../config/index) | 读取和更改配置的设置 |
| [`Shell`](../shell/index) | 运行其他程序，以及操作其他窗口 |

如果某项操作没有对应的方法，宏可以运行 EmEditor 的任何[命令](../../cmd/index)。请参阅[运行 EmEditor 的命令 (教程)](../tutorial/tutorial_command)。

要查找适合某项操作的方法，请参阅[查找合适的方法 (教程)](../tutorial/tutorial_tasks)。
