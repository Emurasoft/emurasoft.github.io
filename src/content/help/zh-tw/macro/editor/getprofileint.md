# GetProfileInt 方法 (Editor 對象)

按 EmEidtor 的設定，從注冊表或一個 INI 檔案上檢索指定項目的整數值。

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

用下列值之一來指定一個鍵值。eeRegConfig、eeRegEmEditorPlugins 和 eeRegEmEditorUsers 需要 `strConfig` 參數來指定鍵值。

|     |     |
| --- | --- |
| eeRegCommon | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditor v3\\Common or eeCommon.ini\\\[Common\] |
| eeRegRegist | HKEY\_CURRENT\_USER\\Software\\EmSoft\\Regist or eeCommon.ini\\\[Regist\] |
| eeRegLMCommon | HKEY\_LOCAL\_MACHINE\\SOFTWARE\\EmSoft\\EmEditor v3\\Common or eeLM.ini\\\[Common\] |
| eeRegLMRegist | HKEY\_LOCAL\_MACHINE\\SOFTWARE\\EmSoft\\Regist or eeLM.ini\\\[Regist\] |
| eeRegConfig | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditor v3\\Config\\(pszConfig) or eeConfig.ini\\\[(pszConfig)\] |
| eeRegEmEditorPlugins | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditorPlugIns\\(pszConfig) or eePlugins.ini\\\[(pszConfig)\] |
| eeRegEmEditorUsers | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditorUsers\\(pszConfig) or eeUsers.ini\\\[(pszConfig)\] |

`strConfig`

用一個額外的字符串來指定鍵值當 eeRegConfig，eeRegEmEditorPlugins，或 eeRegEmEditorUsers 被選擇時。

`strEntry`

指定要被檢索的值的名稱。

`nDefault`

指定預設值假如沒有找到或不能檢索該值。

## 版本

支持 EmEditor 8.00 或之後的版本。
