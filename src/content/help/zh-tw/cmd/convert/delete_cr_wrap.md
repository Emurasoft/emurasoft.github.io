# 移除換行字元命令

## 摘要

移除各段落中所選行之間的換行字元，以連接這些行。

## 說明

移除選取的行之間的換行字元，將每個段落的各行合併為一行。空行會被保留。這個命令與 [**連接行** 命令](join_lines) 相似，但這個命令不會在合併的行之間插入空格，也不會移除這些行開頭的空白。

如果沒有選取範圍，EmEditor 會詢問是否要選取整個文件。這個命令在 CSV 模式下、垂直選取或多重選取時，或有行被篩選隱藏時無法使用。

## 運行方法

- 預設功能表: **轉換** \> **移除換行字元**
- [全部命令](../tools/all_commands): **轉換** \> **移除換行字元**
- 工具列: 無
- 狀態列: 無
- 預設鍵盤快速鍵: 無

## 外掛程式命令ID

```
EEID_DELETE_CR_WRAP (4144)
```

## 巨集

### \[JavaScript\]

```javascript
document.selection.Format(eeFormatDeleteNL);
```

### \[VBScript\]

```vbscript
document.selection.Format eeFormatDeleteNL
```
