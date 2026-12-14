# 關閉命令

## 摘要

關閉目前的檔案。

## 說明

關閉目前的視窗。如果存在一個已被修改的文檔，則會顯示一個即時消息來讓您選擇是否想要儲存變更。

如果在功能表中選取此命令時按住 Shift 鍵，將與 [**全部關閉** 命令](exit_all) 一樣關閉所有文件。按住 Shift 鍵時，功能表中的命令名稱後會顯示「(所有文件)」。

## 運行方法

- 預設功能表: **檔案** \> **關閉**
- [全部命令](../tools/all_commands): **檔案** \> **關閉**
\> **關閉**
- 工具列: ![關閉按鈕](../../images/appexit.webp)
- 狀態列: 無
- 預設捷徑: CTRL+F4 或 CTRL+W
- 預設捷徑 (Mac): ⌘W

## 外掛程式命令ID

```
EEID_APP_EXIT (4117)
```

## 巨集

### \[JavaScript\]

```javascript
document.close();
```

### \[VBScript\]

```vbscript
document.close
```
