# 切换水平分割命令

## 摘要

切换水平窗口分割。

## 说明

如果当前窗口没有被分割，这个命令将把当前窗口分割成水平窗格，并且会在窗口中心固定分割位置。如果当前窗口只被垂直分割，这个命令会在窗口中心添加水平分割，形成四个窗格。如果当前窗口已经被水平分割了，这个命令则会从当前窗口中移除水平分割，并保留垂直分割（如果有）。

## 运行方法

- 默认菜单: 无
- [所有命令](../tools/all_commands): **窗口**
\> **分割** \> **切换水平分割**
- 工具栏: ![切换水平分割](../../images/windowsplithorzfix.webp)
- 状态栏: 无
- 默认快捷键: CTRL + -
- 默认快捷键 (Mac): ⌥⌘-

## 插件命令 ID

```
EEID_WINDOW_SPLIT_HORZ_TOGGLE (4385)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4385);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4385
```
