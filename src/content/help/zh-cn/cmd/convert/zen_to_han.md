# 半角命令

## 摘要

转换全角字符为半角字符。

## 说明

转换所有所选的全角字符为半角字符。全角字符通常被包括在东亚语言字体中。

如果没有选择内容，EmEditor 会询问是否选择整个文档。

## 运行方法

- 默认菜单: **转换** \> **半角**
- [所有命令](../tools/all_commands): **转换** \> **半角**
- 工具栏: ![半角](../../images/zen_to_han.webp)
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
EEID_ZEN_TO_HAN (4151)
```

## 宏

### \[JavaScript\]

```javascript
document.selection.ChangeWidth(eeWidthHalfWidth | eeWidthAllTypes);
```

### \[VBScript\]

```vbscript
document.selection.ChangeWidth eeWidthHalfWidth Or eeWidthAllTypes
```

## 备注

此命令还会应用在 [**半角/全角转换** 对话框](../../dlg/convert/index) 中用 **将选项设置为默认值** 按钮保存的选项。上面的宏只应用它所传递的标志；要应用这些选项，请添加 `eeWidthJapaneseYen`、`eeWidthKoreanWon`、`eeWidthRightSingleQuotation` 或 `eeWidthRightDoubleQuotation`。
