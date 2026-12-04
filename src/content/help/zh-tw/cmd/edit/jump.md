# 跳躍命令

## 摘要

跳躍到指定行

## 說明

這個命令會顯示 [**「跳轉」** 對話方塊](../../dlg/jump/index)。您可以在這個對話方塊中指定一個行號，文檔會跳轉到指定的行上。

## 運行方法

- 預設功能表: **編輯** \> **跳躍**
- [全部命令](../tools/all_commands): **編輯** \> **進階** \> **跳躍**
- 工具列: ![跳躍按鈕](../../images/jump.webp)
- 狀態列: 無
- 預設捷徑: CTRL+G

## 外掛程式命令ID

```
EEID_JUMP (4139)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4139);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4139
```
