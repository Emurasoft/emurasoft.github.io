# 新建配置列表命令

## 摘要

用一个指定配置(多个项目)创建一个新文件。

## 说明

这个命令由多个文件项目组成。你可以从预先定义的配置中选取。这个命令会用指定的配置创建一个新文件。你可以编辑，删除，或在 [**定义配置** 对话框](../../dlg/configurations/index) 中添加配置。

如果在菜单中选择此命令时按住 Shift 键，新文档将在当前窗口中替换当前文档，而不是在新的标签或窗口中打开。按住 Shift 键时，菜单中的命令名称后会显示“(替换当前文档)”。如果当前文档是空的新文档，因为无论如何都会被替换，所以不会显示。

## 运行方法

- 默认菜单: **文件** \> **新建** \> **(配置名称)**
- [所有命令](../tools/all_commands): **文件** \> **新建** \> **(配置名称)**
- 工具栏: ![新建按钮](../../images/filenew.webp) (点击向下箭头) \+ (配置名称)
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
From EEID_FILE_NEW_CONFIG through EEID_FILE_NEW_CONFIG + 255 (from 7168 through 7168 + 255)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(7168 + i);  // i 是一个从 0 到 255 的整数
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 7168 + i  ' i 是一个从 0 到 255 的整数
```
