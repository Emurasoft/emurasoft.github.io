# 下一页命令

## 摘要

移动光标到下一页。

## 说明

把光标向下移一页。光标会向下移半页，如果在配置属性对话框中的 [**滚动** 页面](../../dlg/properties/scroll/index) 上的 **滚动半页** 复选框被勾选。

## 运行方法

- 默认菜单: 无
- [所有命令](../tools/all_commands): **编辑** \> **垂直移动光标** \> **下一页**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: PAGE DOWN

## 插件命令ID

```
EEID_PAGEDOWN (4163)
```

## 宏

### \[JavaScript\]

```javascript
document.selection.PageDown(false,1);
```

### \[VBScript\]

```vbscript
document.selection.PageDown false,1
```
