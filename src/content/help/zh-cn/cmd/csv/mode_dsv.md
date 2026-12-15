# 用户定义的 DSV 模式命令

## 摘要

选择用户定义的DSV(分隔符分隔)模式。

## 说明

选择用户定义的 DSV (分隔符分隔) 模式。更确切地说，这个命令会选择 **自定义** 对话框的 [**CSV 格式** 页面](../../dlg/customize/csv/index) 上列表中的第三个格式，默认为用户定义的 DSV。

如果在菜单中选择此命令时按住 Shift 键，将对群组中的所有文档执行此命令。按住 Shift 键时，菜单中的命令名称后会显示“(群组中的所有文档)”。

## 运行方法

- 默认菜单: 无
- [所有命令](../tools/all_commands): 无
- 工具栏: ![用户定义的 DSV 模式](../../images/dsv.webp)
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
EEID_MODE_DSV (4476)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4476);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4476
```
