# 展開/摺疊目前的行命令

## 摘要

當顯示大綱時，展開或摺疊目前的行。

## 說明

當顯示大綱檢視時，如果目前的行被折疊，這個命令會展開目前的行；如果目前的行是展開的，那麼這個命令會折疊目前的行。這與按一下文字行左邊的「+」按鈕或「-」按鈕是一樣的。必須顯示大綱導引 (請參見 [**大綱導引** 命令](../view/outline_guide))。

## 執行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **編輯** \> **大綱** \> **展開/摺疊目前的行**
- 工具列: 無
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_OUTLINE_TOGGLE_LINE (4412)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4412);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4412
```
