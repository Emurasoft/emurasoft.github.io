# 字型命令

## 摘要

顯示快顯功能表選擇字型。

## 說明

這個命令會顯示一個快顯功能表，其中包括 [**最近的字型** (多個項目) 命令](mru_font1)、[**放大字型**](increase_font_size)、[**縮小字型**](decrease_font_size)、[**重設字型大小**](reset_font_size) 和 [**將目前的字型大小設為預設值**](set_default_font_size) 命令、**字型類別** 子功能表、[**字型** 命令](font)，以及 [**使用 DirectWrite** 命令](use_directwrite)。

## 執行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **檢視** \> **字型** >
**字型** (快顯功能表)
- 工具列: ![字型命令](../../images/fontpopup.webp) (按一下箭頭)
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_FONT_POPUP (4282)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4282);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4282
```
