# 临时隐藏引号命令

## 摘要

临时显示当前的 CSV 文档，不带引号或转义字符。

## 说明

切换是否临时显示当前的 CSV 文档而不带引号或转义字符。

## 运行方法

- 默认菜单: **CSV** \> **临时隐藏引号**
- [所有命令](../tools/all_commands): **CSV** \> **临时隐藏引号**
- 工具栏: ![临时隐藏引号](../../images/csv_hide_quotes.webp)
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
EEID_CSV_HIDE_QUOTES (4067)
```

## 宏

### \[JavaScript\]

```javascript
document.HideQuotes = !document.HideQuotes;
```

### \[VBScript\]

```vbscript
document.HideQuotes = Not document.HideQuotes
```
