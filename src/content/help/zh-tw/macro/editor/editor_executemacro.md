# ExecuteMacro 方法 (Editor 物件)

執行一個指定的巨集。

### \[JavaScript\]

```javascript
editor.ExecuteMacro( strMacroFileName[, nFlags] );
```

### \[VBScript\]

```vbscript
editor.ExecuteMacro strMacroFileName[, nFlags]
```

## 參數

`strMacroFileName`

指定要執行的巨集檔案的路徑和檔案名，或記憶體中的巨集文字。

`nFlags`

指定下列值的組合。如果省略，則 `strMacroFileName` 參數指定巨集檔案的路徑和檔案名，並根據副檔名確定巨集的類型。

|     |     |
| --- | --- |
| eeRunFile | `strMacroFileName` 參數指定巨集檔案的路徑以及檔案名。 |
| eeRunText | `strMacroFileName` 參數指定記憶體上的巨集文字。 |
| eeMacroLangJScript | 巨集程式碼是 JScript。 |
| eeMacroLangV8 | 巨集是 V8。 |
| eeMacroLangVBScript | 巨集程式碼是 VBScript。 |
| eeMacroSyncOnly | 同步執行巨集。 |

## 返回值

不使用返回值。

## 範例

### \[JavaScript\]

```javascript
editor.ExecuteMacro( "E:\\Macros\\Macro.jsee", eeRunFile | eeMacroLangJScript );
editor.ExecuteMacro( "alert('Hello')", eeRunText | eeMacroLangJScript );
```

### \[VBScript\]

```vbscript
editor.ExecuteMacro "E:\Macros\Macro.jsee", eeRunFile Or eeMacroLangJScript
editor.ExecuteMacro "alert('Hello')", eeRunText Or eeMacroLangJScript
```

## 版本

支援 EmEditor 17.0 或之後的版本。
