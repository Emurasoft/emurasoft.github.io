# 首字母大写命令

## 摘要

让选区中每一个单词的首字母大写。

## 说明

让选区中每一个单词的首字母大写，并且把单词中的其他字母转换为小写。

如果没有选择内容，EmEditor 会询问是否选择整个文档。

## 运行方法

- 默认菜单: **转换** \> **首字母大写**
- [所有命令](../tools/all_commands): **转换** \> **首字母大写**
- 工具栏: ![首字母大写](../../images/capitalize.webp)
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
EEID_CAPITALIZE (4381)
```

## 宏

### \[JavaScript\]

```javascript
document.selection.ChangeCase(eeCaseCapitalize);
```

### \[VBScript\]

```vbscript
document.selection.ChangeCase eeCaseCapitalize
```
