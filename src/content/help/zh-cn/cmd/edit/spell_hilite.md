# 对高亮文本进行拼写检查命令

## 摘要

启用或禁用对高亮文本的拼写检查。

## 说明

打开或关闭当前配置中高亮文本的拼写检查。错误拼写的字词会以红色下划线显示。只有在 [**拼写检查** 命令](spell_toggle) 处于打开状态时，此命令才可用。

## 运行方法

- 默认菜单: **编辑** \> **拼写检查** \> **拼写检查范围** \> **已高亮的文本**
- [所有命令](../tools/all_commands): **编辑** \> **拼写检查** \> **拼写检查范围** \> **高亮文本**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
EEID_SPELL_HILITE (4519)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4519);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4519
```
