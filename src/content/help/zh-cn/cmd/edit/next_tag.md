# 查找匹配标签命令

## 摘要

移动光标至匹配的标签。

## 说明

当光标位于一个XML或XHTML文档中的标记处时，这个命令会把光标移到相对应的标记处。如果光标在标记所包括的范围之外，光标会被放在相对应的标记之外。如果光标在标记包括的范围之内，光标会被放在相对应的标记之内。

## 运行方法

- 默认菜单: **搜索** \> **查找匹配的标签**
- [所有命令](../tools/all_commands): **编辑** \> **水平移动光标** \> **查找配对的标签**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: CTRL+.

## 插件命令ID

```
EEID_NEXT_TAG (4601)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4601);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4601
```
