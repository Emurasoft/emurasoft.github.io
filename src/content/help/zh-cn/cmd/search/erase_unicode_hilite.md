# 取消 Unicode 高亮命令

## 摘要

取消高亮显示无法转换为要保存的编码的 Unicode 字符。

## 说明

清除由 [**查找下一个警告/Unicode 字符** 命令](find_next_unicode)、[**查找上一个警告/Unicode 字符** 命令](find_prev_unicode) 或被取消的保存所检查的编码中无法转换的 Unicode 字符的高亮。这个命令不会更改用来保存文件的编码，也不会清除警告字符的高亮。

## 运行方法

- 默认菜单: **搜索** \> **取消 Unicode 高亮**
- [所有命令](../tools/all_commands): **搜索** \> **Unicode** \> **取消 Unicode 高亮**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: ALT+F9
- 默认快捷键 (Mac): ⌥F9

## 插件命令ID

```
EEID_ERASE_UNICODE_HILITE (4377)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4377);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4377
```
