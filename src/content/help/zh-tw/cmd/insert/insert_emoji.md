# 插入表情符號命令

## 摘要

開啟 Windows 表情符號面板，插入表情符號、顏文字和符號。

## 說明

在游標處開啟 Windows 表情符號面板（與 Windows 標誌鍵 + 句點相同的面板）。在面板中選擇的表情符號、顏文字和符號會以文字插入到游標處。無法插入 GIF 等圖像。這個命令可在 Windows 10 版本 1709 或更新版本中使用，文件為唯讀時無法使用。

## 執行方法

- 預設功能表: **插入** \> **插入表情符號**
- [全部命令](../tools/all_commands): **插入** \> **插入表情符號**
- 工具列: ![插入表情符號](../../images/insert_emoji.webp)
- 狀態列: 無
- 預設捷徑: 無
- 預設捷徑 (Mac): ⌃⌘Space

## 外掛程式命令ID

```
EEID_INSERT_EMOJI (23294)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23294);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23294
```
