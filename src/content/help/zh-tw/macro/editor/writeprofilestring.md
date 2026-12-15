# WriteProfileString 方法 (Editor 對象)

按 EmEditor 設定，設置一個字串值到注冊表或一個 INI 檔案中。

### \[JavaScript\]

```javascript
editor.WriteProfileString( nKey, strConfig, strEntry, strData [ , nType ] );
```

### \[VBScript\]

```vbscript
editor.WriteProfileString nKey, strConfig, strEntry, strData [ , nType ]
```

## 參數

`nKey`

用下列值之一來指定一個機碼。eeRegConfig、eeRegEmEditorPlugins 和 eeRegEmEditorUsers 需要 `strConfig` 參數來指定機碼。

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

用額外的字串來指定機碼當 eeRegConfig，eeRegEmEditorPlugins，或 eeRegEmEditorUsers 被選取時。

`strEntry`

指定要寫入的值的名稱。

`strData`

指定要存儲的數據。

`nType`

指定數據類型。可以是零或下列值。如果是零或被省略，則指定普通字串類型。如果指定了其他值，會發生錯誤。

|     |     |
| --- | --- |
| eeRegQWord | 數據是以字串表示的 64 位元整數。如果字串以 "0x" 開頭，該整數被視為十六進位整數，否則被視為十進位整數。 |

## 範例

此範例說明如何寫入 64 位元整數值。

### \[JavaScript\]

```javascript
nLow = 0x02000183;
nHigh = 0x00000004;
s64 = "0x" + nHigh.toString(16) + ("00000000" + nLow.toString(16)).slice(-8);
editor.WriteProfileString( eeRegCommon, "", "FindFlag", s64, eeRegQWord );
```

## 版本

支持 EmEditor 8.00 或之後的版本。
