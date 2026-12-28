# GetProfileInt 方法 (Editor 物件)

按 EmEditor 的設定，從登錄或一個 INI 檔案上檢索指定項目的整數值。

### \[JavaScript\]

```javascript
n = editor.GetProfileInt( nKey, strConfig, strEntry, nDefault );
```

### \[VBScript\]

```vbscript
n = editor.GetProfileInt( nKey, strConfig, strEntry, nDefault )
```

## 參數

`nKey`

用下列值之一來指定一個機碼。eeRegConfig、eeRegEmEditorPlugins 和 eeRegEmEditorUsers 需要 `strConfig` 參數來指定機碼。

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

用一個額外的字串來指定機碼當 eeRegConfig，eeRegEmEditorPlugins，或 eeRegEmEditorUsers 被選擇時。

`strEntry`

指定要被檢索的值的名稱。

`nDefault`

指定預設值假如沒有找到或不能檢索該值。指定 `eeQueryDefault` 可檢索 EmEditor 中此項目的預設值。如果 EmEditor 沒有此項目，會發生錯誤。

## 範例

### \[JavaScript\]

以下範例會顯示巨集使用 WriteProfileInt 方法儲存的數字。

```javascript
n = editor.GetProfileInt( eeRegEmEditorUsers, "MyMacro", "Count", 0 );
alert( n );
```

## 版本

支援 EmEditor 8.00 或之後的版本。
