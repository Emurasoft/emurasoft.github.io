# 半形命令

## 摘要

轉換全形字元為半形字元。

## 說明

轉換所有選取的全形字元為半形字元。全形字元通常被包括在東亞語言字型中。

如果沒有選取範圍，EmEditor 會詢問是否要選取整個文件。

## 運行方法

- 預設功能表: **轉換** \> **半形**
- [全部命令](../tools/all_commands): **轉換** \> **半形**
- 工具列: ![半形](../../images/zen_to_han.webp)
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_ZEN_TO_HAN (4151)
```

## 巨集

### \[JavaScript\]

```javascript
document.selection.ChangeWidth(eeWidthHalfWidth | eeWidthAllTypes);
```

### \[VBScript\]

```vbscript
document.selection.ChangeWidth eeWidthHalfWidth Or eeWidthAllTypes
```

## 備註

這個命令也會套用在 [**半形字/全形字轉換** 對話方塊](../../dlg/convert/index) 中以 **將選項設定為預設值** 按鈕儲存的選項。上面的巨集只會套用它所傳遞的旗標；若要套用這些選項，請加上 `eeWidthJapaneseYen`、`eeWidthKoreanWon`、`eeWidthRightSingleQuotation` 或 `eeWidthRightDoubleQuotation`。
