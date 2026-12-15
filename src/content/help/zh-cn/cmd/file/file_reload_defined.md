# 要重新载入的编码列表命令

## 摘要

用一个指定的编码(多个项目)重新载入当前文件。

## 说明

这个命令由多个菜单项目组成。你可以从预先定义的编码中选取一个。这个命令会用指定的编码从磁盘上重新载入当前打开的文件。如果文档已被更改了，这个命令会用最新的内容来取代文档。如果文档在EmEditor中被更改了，那么EmEditor会显示一条提示消息"您确定您想要放弃更改吗？"。选择 **是** 会放弃之前所做的修改，并且重新载入新的内容。选择 **否** 会中止重新载入并让你继续编辑文档。

## 运行方法

- 默认菜单: **文件** \> **重新载入** \> **(编码)**
- [所有命令](../tools/all_commands): **文件** \> **重新载入** \> **(编码)**
- 工具栏: ![重新载入按钮](../../images/reload.webp) (点击箭头) \-
(编码)
- 状态栏: 在显示的编码上双击 \- (编码)
- 默认快捷键: 无

## 插件命令ID

```
From EEID_FILE_RELOAD_DEFINED through EEID_FILE_RELOAD_DEFINED + 255 (from 6656 through 6656 + 255)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(6656 + i);  // i 是一个从 0 到 255 的整数
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 6656 + i  ' i 是一个从 0 到 255 的整数
```
