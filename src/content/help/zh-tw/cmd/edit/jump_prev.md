# 跳躍到上一個命令

## 摘要

跳躍到輸出列或語法檢查器中的上一個位置。

## 說明

跳轉到輸出列中的上一個位置。如果沒有顯示輸出列，則跳轉到語法檢查器中的上一個位置；如果也沒有顯示語法檢查器，則跳轉到書籤列中的上一個位置。

## 運行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **編輯** \> **進階** \> **跳至上一個**
- 工具列: 無
- 狀態列: 無
- 預設捷徑: SHIFT+F4
- 預設捷徑 (Mac): ⇧⌘', ⇧F4

## 外掛程式命令ID

```
EEID_JUMP_PREV (4443)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4443);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4443
```
