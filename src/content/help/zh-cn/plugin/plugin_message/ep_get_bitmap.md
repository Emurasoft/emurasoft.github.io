# EP\_GET\_BITMAP

检索显示在工具栏上的插件的位图资源 ID，包括各种大小和颜色深度。

```
EP_GET_BITMAP
hwnd = hwndParent;
wParam = flags;
lParam = 0;
```

## 参数

`hwndParent`

EmEditor 框架窗口的窗口句柄，或插件设置对话框等对话框的窗口句柄。

`flags`

指定要检索的一个位图的位图大小和颜色深度。它是下列标志的组合。EmEditor 目前不发送 BITMAP\_256\_COLOR。

| 值 | 含义 |
| --- | --- |
| BITMAP\_SMALL | 小位图 (16x16 像素) |
| BITMAP\_LARGE | 大位图 (24x24 像素) |
| BITMAP\_16\_COLOR | 16 色位图 |
| BITMAP\_24BIT\_COLOR | 24 位色彩（真彩色）位图 |
| BITMAP\_256\_COLOR | 256 色位图 |
| BITMAP\_DEFAULT | 默认状态位图 |
| BITMAP\_DISABLED | 停用状态位图 |
| BITMAP\_HOT | 热态位图 |

## 返回值

你必须为所要求的大小和颜色深度返回一个位图资源 ID。如果返回值是零，EmEditor 会用 GetBitmapID 导出函数来检索小 16 色位图。

如果使用[框架](../framework/index)，则无需处理此消息，只需在类中设置 `_IDB_BITMAP`、`_IDB_16C_24`、`_IDB_TRUE_...`。请参阅[所需的成员变量](../member_variables/index)。

## 示例

如果不使用框架，请将以下几行添加到[不使用框架的插件 (教程)](../tutorial/no_framework)中 `PlugInProc` 的 `switch` 语句。`IDB_ICON_16` 和 `IDB_ICON_24` 是资源文件中 16 x 16 像素和 24 x 24 像素的位图。

```cpp
case EP_GET_BITMAP:
	return ( wParam & BITMAP_LARGE ) ? IDB_ICON_24 : IDB_ICON_16;
```
