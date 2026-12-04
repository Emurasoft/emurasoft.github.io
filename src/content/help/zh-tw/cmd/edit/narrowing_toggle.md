# 啟用/停用僅編輯選定區域模式命令

## 摘要

啟用或停用僅編輯選定區域模式:該模式僅允許編輯選定的區域,其他區域不允許訪問。

## 說明

啟用或禁用僅選取的區域 (包括選定區域的整個邏輯行) 作為可編輯的區域并且讓其余的區域不允許訪問。

## 運行方法

- 預設功能表: **編輯** \> **僅編輯選定區域**
- [全部命令](../tools/all_commands): **編輯** \> **僅編輯選定區域** \> **啟用/停用僅編輯選定區域模式**
- 工具列: ![切換僅編輯選定區域模式](../../images/narrowing.webp)
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_NARROWING_TOGGLE (4456)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4456);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4456
```
