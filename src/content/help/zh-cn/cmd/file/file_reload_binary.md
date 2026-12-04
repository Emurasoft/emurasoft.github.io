# 重新载入为二进制编码(ASCII视图)命令

## 摘要

用二进制编码(ASCII视图)重新载入当前文件。

## 说明

这个命令会用二进制(ASCII 视图)编码从磁盘上重新加载当前文件。如果文档已被更改了，这个命令会用最新的内容来取代文档。如果文档在 EmEditor 中被更改了，那么 EmEditor 会显示一条提示消息"您确定您想要放弃更改吗？"。选择 **Yes** 会放弃之前所做的修改，并且重新载入新的内容。选择 **No** 会中止重新载入并让你继续编辑文档。

## 运行方法

- 默认菜单: **文件** \> **重新载入** \> **二进制(ASCII视图)**
- [所有命令](../tools/all_commands): **文件** \> **重新载入** \> **二进制(ASCII视图)**
- 工具栏: ![重新载入按钮](../../images/reload.webp)（点击箭头） \> **系统默认**
- 状态栏: （在显示的 **编码** 上双击） \> **二进制(ASCII 视图)**
- 默认快捷键: 无

## 插件命令ID

```
EEID_FILE_RELOAD_BINARY (4438)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4438);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4438
```
