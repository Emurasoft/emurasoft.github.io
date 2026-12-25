# AI 協助寫作命令

## 摘要

啟用或停用 AI 協助寫作。

## 說明

為目前的組態啟用或停用 AI 協助寫作。此設定與組態屬性的 [**AI 助理** 頁面](../../dlg/properties/ai_assist/index) 中的 **啟用 AI 協助寫作** 核取方塊相同。

啟用 AI 協助寫作後，當你在行尾輸入文字時，EmEditor 會在游標處顯示建議。顯示建議時，可以使用下列按鍵：

| 按鍵 | 動作 |
| --- | --- |
| Tab 或 End | 接受整個建議。 |
| 向右鍵 | 接受下一個字元。 |
| Ctrl+向右鍵 | 接受下一個單字。 |
| Ctrl+Space | 要求其他建議。 |
| Esc | 取消建議。 |

如果沒有顯示建議，在行中的任何位置按 Ctrl+Space 即可要求建議。

只有在 **自訂** 對話方塊的 [**AI 選項** 頁面](../../dlg/customize/ai/index) 中勾選了 **啟用 AI** 核取方塊並指定了供應商和模型時，此命令才可使用。

此命令只有在 EmEditor Professional 中才能使用。

## 執行方法

- 預設功能表: **AI** \> **AI 協助寫作**
- [所有命令](../tools/all_commands): **AI** \> **AI 協助寫作**
- 工具列: AI 工具列上的第一個按鈕
- 狀態列: 無
- 預設快速鍵: 無

## 外掛程式命令 ID

```
EEID_AI_ASSISTED_WRITING (23288)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23288);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23288
```
