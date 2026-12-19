# 快速檢視命令

## 摘要

在一般模式與巨型檔案的快速檢視模式之間切換。

## 說明

以快速檢視模式重新開啟目前的文件；如果文件已處於快速檢視模式，則以一般模式重新開啟。快速檢視模式幾乎能瞬間開啟巨型檔案，而無需將整個檔案載入記憶體，並讓您能檢視、搜尋和編輯該檔案。詳細資訊請參見[在快速檢視模式中開啟和編輯巨型檔案](../../howto/file/file_fast_view)。

大小等於或大於 **自訂** 對話方塊中 [**快速檢視** 頁面](../../dlg/customize/fast_view/index) 上的 **啟用快速檢視模式所需的最小檔案大小** 的檔案，會自動以快速檢視模式開啟。

切換到快速檢視模式時，如果文件有未儲存的變更，EmEditor 會詢問是否要捨棄這些變更。切換回一般模式時，如果文件有未儲存的編輯內容，EmEditor 會詢問是否要儲存。此命令不適用於未命名的文件、正在讀取檔案時、以開啟篩選器或位元組範圍開啟的文件，或快速檢視模式不支援該編碼的情況。

## 執行方法

- 預設功能表: **編輯** \> **快速檢視**
- [全部命令](../tools/all_commands): **編輯** \> **進階** \> **快速檢視**
- 工具列: ![快速檢視](../../images/fast_view.webp)
- 狀態列: 按兩下 **FAST**
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_FAST_VIEW (23289)
```

## 巨集

### \[JavaScript\]

```javascript
document.FastView = true;
or
document.FastView = false;
```

### \[VBScript\]

```vbscript
document.FastView = True
or
document.FastView = False
```
