# EP\_GET\_MASK

检索工具栏上插件按钮的遮罩颜色。

```
EP_GET_MASK
hwnd = hwndParent;
wParam = flags;
lParam = 0;
```

## 参数

`hwndParent`

EmEditor 框架窗口的窗口句柄，或插件设置对话框等对话框的窗口句柄。

`flags`

为一个要检索的位图指定位图颜色深度。EmEditor 目前只发送 BITMAP\_24BIT\_COLOR。

| 值 | 含义 |
| --- | --- |
| BITMAP\_24BIT\_COLOR | 24 位色彩（真彩色）位图 |
| BITMAP\_256\_COLOR | 256 色位图 |

## 返回值

你必须以 RGB( r, g, b ) 值返回工具栏上插件按钮的遮罩颜色。位图上的遮罩颜色会被替换为工具栏的背景色。大位图的遮罩颜色必须与小位图的遮罩颜色相同。目前，你不能为 16 色位图指定遮罩颜色。如果返回值是零，EmEditor 会使用 RGB(192,192,192) 作为默认的遮罩颜色。

如果使用[框架](../framework/index)，则无需处理此消息，只需在类中设置 `_MASK_TRUE_COLOR`。请参阅[所需的成员变量](../member_variables/index)。

## 示例

如果不使用框架，请将以下几行添加到[不使用框架的插件 (教程)](../tutorial/no_framework)中 `PlugInProc` 的 `switch` 语句。

```cpp
case EP_GET_MASK:
	return RGB( 255, 255, 255 );
```
