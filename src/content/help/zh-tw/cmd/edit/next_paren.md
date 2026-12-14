# 尋找符合的括弧命令

## 摘要

移動游標到相應的括弧。

## 說明

當游標位于一個圓括號或方括號處時，這個命令將把游標移動到相對應的圓括號或方括號處。如果游標位于圓括號或方括號處所囊括的範圍之外，那這個命令會把游標放在相對應的圓括號或方括號之外。如果游標位于圓括號或方括號處所囊括的範圍之內，那么它會被放在相對應圓括號或方括號之內。

## 運行方法

- 預設功能表: **搜尋** \> **尋找符合的括弧**
- [全部命令](../tools/all_commands): **編輯** \> **水平移動游標** \> **尋找符合的括弧**
- 工具列: ![尋找符合的括弧](../../images/nextparen.webp)
- 狀態列: 無
- 預設捷徑: CTRL+\]
- 預設捷徑 (Mac): ⌃]

## 外掛程式命令ID

```
EEID_NEXT_PAREN (4276)
```

## 巨集

### \[JavaScript\]

```javascript
document.selection.GoToBrace(false);
```

### \[VBScript\]

```vbscript
document.selection.GoToBrace false
```
