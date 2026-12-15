# 全角命令

## 摘要

转换半角字符为全角字符。

## 说明

转换所有选取的半角字符为全角字符。全角字符通常被包括在东亚语言字体中。

如果没有选择内容，EmEditor 会询问是否选择整个文档。

## 运行方法

- 默认菜单: **转换** \> **全角**
- [所有命令](../tools/all_commands): **转换** \> **全角**
- 工具栏: ![全角](../../images/han_to_zen.webp)
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
EEID_HAN_TO_ZEN (4152)
```

## 宏

### \[JavaScript\]

```javascript
document.selection.ChangeWidth(eeWidthFullWidth | eeWidthAllTypes);
```

### \[VBScript\]

```vbscript
document.selection.ChangeWidth eeWidthFullWidth Or eeWidthAllTypes
```

## 备注

此命令还会应用在 [**半角/全角转换** 对话框](../../dlg/convert/index) 中用 **将选项设置为默认值** 按钮保存的选项。上面的宏只应用它所传递的标志；要应用这些选项，请添加 `eeWidthJapaneseYen`、`eeWidthKoreanWon`、`eeWidthRightSingleQuotation` 或 `eeWidthRightDoubleQuotation`。
