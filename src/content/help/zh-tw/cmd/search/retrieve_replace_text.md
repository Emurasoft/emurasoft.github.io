# 設置單字為取代字串命令

## 摘要

設置目前的游標所在的單字為取代字串。

## 說明

將選取的文字 (如果沒有選取文字，則為游標所在處的單字) 設置為 [**取代下一個** 命令](replace_next) 的取代字串。在執行這個命令之後，如果您再選擇 [**取代下一個** 命令](replace_next)，它會馬上用該命令所指定的單字取代下一個查詢單字。[**取代** 對話方塊](../../dlg/replace/index) 會在 **取代為** 方塊中顯示用這個命令指定的單字。

## 運行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **搜尋** \> **尋找/取代** \> **設定取代單字**
- 工具列: 無
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_RETRIEVE_REPLACE_TEXT (4446)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4446);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4446
```
