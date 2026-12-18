# CSV 模式命令

## 摘要

切換到 CSV (逗號分隔) 模式。

## 說明

選擇 CSV (逗號分隔) 模式。更精確地說，這個命令會選擇 **自訂** 對話方塊的 [**CSV 格式** 頁面](../../dlg/customize/csv/index) 清單中的第一個格式，預設為 CSV。

如果在功能表中選取此命令時按住 Shift 鍵，將對群組中的所有文件執行此命令。按住 Shift 鍵時，功能表中的命令名稱後會顯示「(群組中的所有文件)」。

## 運行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): 無
- 工具列: ![CSV 模式](../../images/csv.webp)
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_MODE_CSV (4459)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4459);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4459
```
