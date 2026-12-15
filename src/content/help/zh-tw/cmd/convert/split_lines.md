# 分割行命令

## 摘要

通過插入換行字元和移除行尾空格來分割行。

## 說明

通過插入換行字元和移除行尾空格來分割行。與 [**插入換行字元** 命令](insert_cr_wrap) 相似，但是該命令會刪除新行之前每一行的空格。新行的換行方式將與目前的行的換行方式一致。

如果沒有選取範圍，EmEditor 會詢問是否要選取整個文件。這個命令只有在文件有換行 (不是 **不換行**) 時才能使用，而且在垂直選取或多重選取時無法使用。

## 運行方法

- 預設功能表: **轉換** \> **分割行**
- [全部命令](../tools/all_commands): **轉換** \> **分割行**
- 工具列: 無
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_SPLIT_LINES (4379)
```

## 巨集

### \[JavaScript\]

```javascript
document.selection.Format(eeFormatSplitLines);
```

### \[VBScript\]

```vbscript
document.selection.Format eeFormatSplitLines
```
