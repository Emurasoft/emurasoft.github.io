# 查找下一个命令

## 摘要

查找下一个匹配。

## 说明

用同样的参数查找与之前搜索过的字符串相同的下一个匹配。

## 运行方法

- 默认菜单: **搜索** \> **下一个**
- [所有命令](../tools/all_commands): **搜索** \> **查找/替换** \> **下一个**
- 工具栏: ![查找下一个按钮](../../images/editrepeat.webp)
- 状态栏: 无
- 默认快捷键: F3

## 插件命令ID

```
EEID_EDIT_REPEAT (4202)
```

## 宏

### \[JavaScript\]

```javascript
document.selection.FindRepeat(eeFindRepeatNext);
```

### \[VBScript\]

```vbscript
document.selection.FindRepeat eeFindRepeatNext
```
