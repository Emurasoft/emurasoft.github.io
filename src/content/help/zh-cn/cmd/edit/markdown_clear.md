# 清除所有格式命令

## 摘要

清除所选文本的粗体、斜体和代码格式。

## 说明

清除所选文本的粗体、斜体和代码格式。只有在选择了文本时，此命令才可用。

在 HTML 文档中，这个命令会插入 HTML 标签而不是 Markdown 语法。当文档为只读时，此命令不可用。

## 运行方法

- 默认菜单: **编辑** \> **Markdown/HTML** \> **清除所有格式**
- [所有命令](../tools/all_commands): **编辑** \> **Markdown/HTML** \> **清除所有格式**
- 工具栏: ![清除所有格式按钮](../../images/markdown_clear.webp)
- 状态栏: 无
- 默认快捷键: 无

## 插件命令 ID

```
EEID_MARKDOWN_CLEAR (23276)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23276);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23276
```
