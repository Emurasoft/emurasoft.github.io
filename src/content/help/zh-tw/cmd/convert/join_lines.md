# 連接行命令

## 摘要

將各段落中所選的行連接為一行，並在連接的行之間插入空格。

## 說明

將每個段落中選取的各行合併為一行。每個被合併的行開頭的空格、Tab 和全形空格會被取代為一個空格。空行會被保留。與 [**移除換行字元** 命令](delete_cr_wrap) 相似，但是該命令會在合併的行之間插入一個空格。

如果沒有選取範圍，EmEditor 會詢問是否要選取整個文件。這個命令在 CSV 模式下、垂直選取或多重選取時，或有行被篩選隱藏時無法使用。

## 執行方法

- 預設功能表: **轉換** \> **連接行**
- [全部命令](../tools/all_commands): **轉換** \> **連接行**
- 工具列: 無
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_JOIN_LINES (4378)
```

## 巨集

### \[JavaScript\]

```javascript
document.selection.Format(eeFormatJoinLines);
```

### \[VBScript\]

```vbscript
document.selection.Format eeFormatJoinLines
```
