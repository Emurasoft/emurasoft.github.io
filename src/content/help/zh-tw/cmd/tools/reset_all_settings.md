# 重設所有設定命令

## 摘要

重設所有 EmEditor 設定並重新啟動 EmEditor。

## 說明

重設所有 EmEditor 設定並重啟 EmEditor。經您確認後，EmEditor 會關閉所有文件 (並提示您儲存已修改的文件)，然後在不還原工作區的情況下重新啟動。

## 執行方法

- 預設功能表: **工具**
\> **重設所有設定**
- [所有命令](all_commands): **工具**
\> **重設所有設定**
- 工具列: 無
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_RESET_ALL (3860)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3860);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3860
```
