# 切換水平分割命令

## 摘要

切換水平視窗分割。

## 說明

如果目前的視窗沒有被分割，這個命令會把目前的視窗分割成水平窗格，並且會立即在視窗中心固定分割位置。如果目前的視窗只被垂直分割，這個命令會在視窗中心新增水平分割，形成四個窗格。如果目前的視窗已經被水平分割了，這個命令則會從目前的視窗中移除水平分割，並保留任何垂直分割。

## 執行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **視窗**
\> **分割** \> **切換水平分割**
- 工具列: ![切換水平分割](../../images/windowsplithorzfix.webp)
- 狀態列: 無
- 預設捷徑: CTRL + -
- 預設捷徑 (Mac): ⌥⌘-

## 外掛程式命令 ID

```
EEID_WINDOW_SPLIT_HORZ_TOGGLE (4385)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4385);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4385
```
