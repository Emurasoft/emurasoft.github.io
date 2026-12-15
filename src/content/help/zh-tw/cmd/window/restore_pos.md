# 還原視窗位置命令

## 摘要

將視窗還原到上次儲存的位置。

## 說明

該命令會把視窗還原到之前儲存過的位置。在使用這個命令之前，視窗位置必須先通過按一下 **儲存目前視窗位置** 按鈕被儲存；該按鈕位於 [**自訂** 對話方塊](../../dlg/customize/index) 中 [**視窗** 頁面](../../dlg/customize/window/index) 上。在儲存位置之前，此命令會停用。

## 運行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **視窗**
\> **還原** \> **還原視窗位置**
- 工具列: 無
- 狀態列: 無
- 預設捷徑: CTRL + 9
- 預設捷徑 (Mac): ⌘9

## 外掛程式命令 ID

```
EEID_RESTORE_POS (4406)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4406);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4406
```
