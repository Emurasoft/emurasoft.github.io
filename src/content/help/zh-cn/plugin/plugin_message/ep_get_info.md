# EP\_GET\_INFO

检索有关插件的信息。

```
EP_GET_INFO
hwnd = hwndParent;
wParam = flag;
lParam = 0;
```

## 参数

`hwndParent`

EmEditor 框架窗口或 EmEditor 视图的窗口句柄。

`flag`

指定被请求的信息类型。它是下列值之一。

| 值 | 含义 |
| --- | --- |
| EPGI\_ALLOW\_OPEN\_SAME\_GROUP | 如果插件允许 EmEditor 在同一个群组中打开新文件，则返回 TRUE。 |
| EPGI\_ALLOW\_MULTIPLE\_INSTANCES | 如果插件支持多个实例，则返回 TRUE。要允许插件同时在多个框架中运行，这个消息应该返回 TRUE。请注意，当多个实例运行时，全局变量是共享的。 |
| EPGI\_MAX\_EE\_VERSION | 返回支持的 EmEditor 最新的版本号 \* 1000。EmEditor 不发送此值。 |
| EPGI\_MIN\_EE\_VERSION | 返回支持的 EmEditor 最旧的版本号 \* 1000。EmEditor 不发送此值。 |
| EPGI\_SUPPORT\_EE\_PRO | 如果支持 EmEditor Professional，则返回 TRUE。EmEditor 不发送此值。 |
| EPGI\_SUPPORT\_EE\_STD | 如果支持 EmEditor Standard，则返回 TRUE。EmEditor 不发送此值。 |
| EPGI\_USE\_CUSTOM\_BAR | 如果插件显示自定义分栏，则返回 TRUE。该插件随后会与其他分栏一起列在[自定义分栏选项](../../cmd/window/pane_menu)菜单中（支持 Version 25.1 或之后的版本）。 |

## 返回值

返回值取决于标志参数。

如果使用[框架](../framework/index)，则无需处理此消息，只需在类中设置 `_ALLOW_OPEN_SAME_GROUP`、`_ALLOW_MULTIPLE_INSTANCES`、`_USE_CUSTOM_BAR`。请参阅[所需的成员变量](../member_variables/index)。

## 示例

如果不使用框架，请将以下几行添加到[不使用框架的插件 (教程)](../tutorial/no_framework)中 `PlugInProc` 的 `switch` 语句。

```cpp
case EP_GET_INFO:
	return wParam == EPGI_ALLOW_OPEN_SAME_GROUP || wParam == EPGI_ALLOW_MULTIPLE_INSTANCES;
```

## 支持版本

支持 EmEditor 5.00 或之后的版本。
