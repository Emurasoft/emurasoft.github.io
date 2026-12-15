# 替换下一个命令

## 摘要

替换下一个匹配并再次查找匹配。

## 说明

用同样的参数，以之前的替换字符串替换之前搜索过的字符串的下一个匹配结果，然后查找下一个匹配结果。搜索不会回绕到文档开头。对于只读文档，此命令不可用。

## 运行方法

- 默认菜单: 无
- [所有命令](../tools/all_commands): **搜索** \> **查找/替换** \> **替换下一个**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
EEID_REPLACE_NEXT (4447)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4447);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4447
```
