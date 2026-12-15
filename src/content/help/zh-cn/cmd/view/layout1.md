# 布局命令

## 摘要

切换此布局。

## 说明

切换此布局（多个项目）。

## 运行方法

- 默认菜单: **查看** \> **布局** \> （ **布局**）
- [所有命令](../tools/all_commands): **查看** \> **布局** \> （ **布局**）
- 工具栏: ![布局](../../images/full_screen.webp)
- 状态栏: 无
- 默认快捷键: F11
- 默认快捷键 (Mac): ⌃⌘L, F11

## 插件命令ID

```
From EEID_LAYOUT1 through EEID_LAYOUT1 + 15 (from 22592 through 22592 + 15)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(22592 + i);  // i 是一个从 0 到 15 的整数
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 22592 + i  ' i 是一个从 0 到 15 的整数
```
