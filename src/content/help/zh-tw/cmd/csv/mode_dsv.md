# 使用者自訂的 DSV 模式命令

## 摘要

切換到使用者自訂的 DSV (分隔符號分隔) 模式。

## 說明

選擇使用者自訂的 DSV (分隔符號分隔) 模式。更精確地說，這個命令會選擇 **自訂** 對話方塊的 [**CSV 格式** 頁面](../../dlg/customize/csv/index) 清單中的第三個格式，預設為使用者自訂的 DSV。

如果在功能表中選取此命令時按住 Shift 鍵，將對群組中的所有文件執行此命令。按住 Shift 鍵時，功能表中的命令名稱後會顯示「(群組中的所有文件)」。

## 運行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): 無
- 工具列: ![使用者自訂的 DSV 模式](../../images/dsv.webp)
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_MODE_DSV (4476)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4476);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4476
```
