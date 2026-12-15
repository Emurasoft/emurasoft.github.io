# 小写命令

## 摘要

把选定文本全部转换为小写字符。

## 说明

把选定文本全部转换为小写字符。例如，A 会变成 a, Ä
会变成 ä，还有 Λ 会变成 λ.

如果没有选择内容，EmEditor 会询问是否选择整个文档。

## 运行方法

- 默认菜单: **转换** \> **小写**
- [所有命令](../tools/all_commands): **转换** \> **小写**
- 工具栏: ![小写](../../images/make_lower.webp)
- 状态栏: 无
- 默认快捷键: CTRL+U
- 默认快捷键 (Mac): ⌘U

## 插件命令ID

```
EEID_MAKE_LOWER (4150)
```

## 宏

### \[JavaScript\]

```javascript
document.selection.ChangeCase(eeCaseLowerCase);
```

### \[VBScript\]

```vbscript
document.selection.ChangeCase eeCaseLowerCase
```
