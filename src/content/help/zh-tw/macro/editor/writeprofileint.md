# WriteProfileInt 方法 (Editor 物件)

設一個整數值到登錄中或一個取決於 EmEditor 設定的 INI 檔案中。

### \[JavaScript\]

```javascript
editor.WriteProfileInt( nKey, strConfig, strEntry, nData );
```

### \[VBScript\]

```vbscript
editor.WriteProfileInt nKey, strConfig, strEntry, nData
```

## 參數

`nKey`

用下列值之一來指定一個機碼。eeRegConfig、
eeRegEmEditorPlugins 和 eeRegEmEditorUsers 需要 `strConfig` 參數來指定機碼。

|     |     |
| --- | --- |
| eeRegCommon | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditor v3\\Common 或 eeCommon.ini\\\[Common\] |
| eeRegRegist | HKEY\_CURRENT\_USER\\Software\\EmSoft\\Regist 或 eeCommon.ini\\\[Regist\] |
| eeRegLMCommon | HKEY\_LOCAL\_MACHINE\\SOFTWARE\\EmSoft\\EmEditor v3\\Common 或 eeLM.ini\\\[Common\] |
| eeRegLMRegist | HKEY\_LOCAL\_MACHINE\\SOFTWARE\\EmSoft\\Regist 或 eeLM.ini\\\[Regist\] |
| eeRegConfig | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditor v3\\Config\\(strConfig) 或 eeConfig.ini\\\[(strConfig)\] |
| eeRegEmEditorPlugins | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditorPlugIns\\(strConfig) 或 eePlugins.ini\\\[(strConfig)\] |
| eeRegEmEditorUsers | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditorUsers\\(strConfig) 或 eeUsers.ini\\\[(strConfig)\] |

`strConfig`

用另一個字串來指定機碼當 eeRegConfig，eeRegEmEditorPlugins，或 eeRegEmEditorUsers 被選取。

`strEntry`

指定要寫入的值的名稱。

`nData`

指定要儲存的資料。

## 範例

### \[JavaScript\]

以下範例會計算巨集已執行的次數。

```javascript
n = editor.GetProfileInt( eeRegEmEditorUsers, "MyMacro", "Count", 0 );
editor.WriteProfileInt( eeRegEmEditorUsers, "MyMacro", "Count", n + 1 );
```

## 版本

支援 EmEditor 8.00 或之後的版本。
