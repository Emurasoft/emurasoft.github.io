# 字体命令

## 摘要

显示弹出菜单来选择一个字体。

## 说明

这个命令会显示一个弹出菜单，其中包括 [**最近使用的字体** (多个项目) 命令](mru_font1)，[**增大字体大小**](increase_font_size)、[**减小字体大小**](decrease_font_size)、[**重设字体大小**](reset_font_size) 和 [**把当前字体大小设为默认值**](set_default_font_size) 命令，**字体类别** 子菜单，[**字体** 命令](font)，以及 [**使用 DirectWrite** 命令](use_directwrite)。

## 运行方法

- 默认菜单: 无
- [所有命令](../tools/all_commands): **查看** \> **字体** >
**字体**（弹出菜单）
- 工具栏: ![字体按钮](../../images/fontpopup.webp)（点击箭头）
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
EEID_FONT_POPUP (4282)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4282);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4282
```
