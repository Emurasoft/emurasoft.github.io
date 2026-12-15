# 删除到行首命令

## 摘要

从光标位置删除到行首。

## 说明

从光标位置删除文本到逻辑行的开头。如果选择了文本，这个命令会删除从选区开始处所在逻辑行的开头到选区末尾的文本。

## 运行方法

- 默认菜单: 无
- [所有命令](../tools/all_commands): **编辑** \> **删除**
\> **删除到行首**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
EEID_DELETE_LEFT_LINE (4302)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4302);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4302
```
