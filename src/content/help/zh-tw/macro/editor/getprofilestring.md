# GetProfileString 方法 (Editor 物件)

按 EmEditor 的設定，從登錄或一個 INI 檔案上檢索指定項目的字串值。

### \[JavaScript\]

```javascript
str = editor.GetProfileString( nKey, strConfig, strEntry, strDefault );
```

### \[VBScript\]

```vbscript
str = editor.GetProfileString( nKey, strConfig, strEntry, strDefault )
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

用一個額外的字串來指定機碼當 eeRegConfig，eeRegEmEditorPlugins，或 eeRegEmEditorUsers 被選擇時。

`strEntry`

指定要被檢索的值的名稱。

`strDefault`

指定預設值假如沒有找到或不能檢索該值。

## 範例

此範例說明如何檢索 64 位元整數值。

### \[JavaScript\]

```javascript
nHigh = 0;
nLow = 0;
s = editor.GetProfileString( eeRegCommon, "", "FindFlag", "0" );
if( s.length == 18 && s.substr( 0, 2 ) == "0x" ) {
nHigh = parseInt( s.substr( 2, 8 ), 16 );
nLow = parseInt( s.substr( 10, 8 ), 16 );
}
```

## 版本

支援 EmEditor 8.00 或之後的版本。
