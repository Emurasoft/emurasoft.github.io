# 查找上一个警告/Unicode 字符命令

## 摘要

查找上一个无法转换为要保存的编码的警告或 Unicode 字符。

## 说明

查找上一个警告字符或无法转换为文档当前编码（状态栏中显示的编码）的 Unicode 字符，并选取该字符。警告字符是在配置属性的 [**字符检查** 页面](../../dlg/properties/char_check/index) 上指定的字符。如果无法转换的 Unicode 字符没有高亮，这个命令会用配置属性的 [**显示** 页面](../../dlg/properties/display/index) 上 **指定部分** 列表框中为 **Unicode 字符** 指定的颜色高亮这些字符。警告字符会用为 **警告字符** 指定的颜色高亮。

如果因为文档包含在所选编码中会丢失的字符而取消保存文档，EmEditor 会选取第一个这样的字符，并高亮所选编码无法保存的字符。使用 [**取消 Unicode 高亮** 命令](erase_unicode_hilite) 可以清除高亮。

## 运行方法

- 默认菜单: **搜索** \> **查找上一个警告/Unicode 字符**
- [所有命令](../tools/all_commands): **搜索** \> **Unicode** \> **查找上一个警告/Unicode 字符**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: SHIFT+F9
- 默认快捷键 (Mac): ⇧F9

## 插件命令ID

```
EEID_FIND_PREV_UNICODE (4376)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4376);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4376
```
