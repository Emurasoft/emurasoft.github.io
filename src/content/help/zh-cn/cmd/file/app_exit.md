# 关闭命令

## 摘要

关闭当前文件。

## 说明

关闭当前窗口。如果存在一个已被修改的文档，则会显示一个即时消息来让你选择是否想要保存变更。

如果在菜单中选择此命令时按住 Shift 键，将与 [**全部关闭** 命令](exit_all) 一样关闭所有文档。按住 Shift 键时，菜单中的命令名称后会显示“(所有文档)”。

## 运行方法

- 默认菜单: **文件** \> **关闭**
- [所有命令](../tools/all_commands): **文件** \> **关闭**
\> **关闭**
- 工具栏: ![关闭按钮](../../images/appexit.webp)
- 状态栏: 无
- 默认快捷键: CTRL+F4 或 CTRL+W
- 默认快捷键 (Mac): ⌘W

## 插件命令ID

```
EEID_APP_EXIT (4117)
```

## 宏

### \[JavaScript\]

```javascript
document.close();
```

### \[VBScript\]

```vbscript
document.close
```
