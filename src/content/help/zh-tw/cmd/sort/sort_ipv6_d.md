# IPv6 位址降序排序命令

## 摘要

把目前的欄中的 IPv6 位址按降序排序。

## 說明

把目前的欄中的 IPv6 位址按降序排序。IPv6 位址必須采用 RFC 5952 推薦的規范文字表示形式。在組態屬性 [**連結** 頁面](../../dlg/properties/link/index)的 **主動字串** 清單方塊中啟用 **IPv6 位址**，讓您能區分 IPv6 位址的文字。

如果在功能表中選取此命令時按住 Shift 鍵，將對群組中的所有文件執行此命令。按住 Shift 鍵時，功能表中的命令名稱後會顯示「(群組中的所有文件)」。

## 運行方法

- 預設功能表: **排序** \> **IPv6 位址遞減排序**
- [全部命令](../tools/all_commands): **排序** \> **IPv6 位址遞減排序**
- 工具列: 無
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_SORT_IPV6_D (4037)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4037);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4037
```
