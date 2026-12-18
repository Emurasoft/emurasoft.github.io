# Unicode 规范化形式 KC（兼容组合）命令

## 摘要

将 Unicode 规范化形式 KC（兼容组合）应用于所选字符串。

## 说明

将在“ [Unicode 标准附录 #15 Unicode Normalization Forms](https://unicode.org/reports/tr15/)”中定义的 Unicode 标准化表单 KC（兼容性组成）应用于所选字符串。

如果没有选择内容，EmEditor 会询问是否选择整个文档。

## 运行方法

- 默认菜单: **转换** \> **编码/解码所选内容** \> **Unicode 规范化形式 KC（兼容组合）**
- [所有命令](../tools/all_commands): **转换** \> **编码/解码所选内容** \> **Unicode 规范化形式 KC（兼容组合）**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: 无

## 插件命令 ID

```
EEID_UNICODE_NORM_FKC (4055)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4055);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4055
```
