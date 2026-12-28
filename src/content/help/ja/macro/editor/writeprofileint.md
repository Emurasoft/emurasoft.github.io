# WriteProfileInt メソッド (Editor オブジェクト)

EmEditor の設定に応じて、レジストリまたは INI ファイルに、整数値を設定します。

### \[JavaScript\]

```javascript
editor.WriteProfileInt( nKey, strConfig, strEntry, nData );
```

### \[VBScript\]

```vbscript
editor.WriteProfileInt nKey, strConfig, strEntry, nData
```

## パラメーター

`nKey`

以下の値のいずれかを指定して、キーを指定します。eeRegConfig、eeRegEmEditorPlugins、eeRegEmEditorUsers には、キーを指定するための `strConfig` パラメーターが必要です。

|     |     |
| --- | --- |
| eeRegCommon | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditor v3\\Common または eeCommon.ini\\\[Common\] |
| eeRegRegist | HKEY\_CURRENT\_USER\\Software\\EmSoft\\Regist または eeCommon.ini\\\[Regist\] |
| eeRegLMCommon | HKEY\_LOCAL\_MACHINE\\SOFTWARE\\EmSoft\\EmEditor v3\\Common または eeLM.ini\\\[Common\] |
| eeRegLMRegist | HKEY\_LOCAL\_MACHINE\\SOFTWARE\\EmSoft\\Regist または eeLM.ini\\\[Regist\] |
| eeRegConfig | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditor v3\\Config\\(strConfig) または eeConfig.ini\\\[(strConfig)\] |
| eeRegEmEditorPlugins | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditorPlugIns\\(strConfig) または eePlugins.ini\\\[(strConfig)\] |
| eeRegEmEditorUsers | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditorUsers\\(strConfig) または eeUsers.ini\\\[(strConfig)\] |

`strConfig`

eeRegConfig、eeRegEmEditorPlugins または eeRegEmEditorUsers が選択されたとき、キーを指定するための追加の文字列を指定します。

`strEntry`

保存する値の名前を指定します。

`nData`

保存するデータを指定します。

## 例

### \[JavaScript\]

次の例では、マクロを実行した回数を数えます。

```javascript
n = editor.GetProfileInt( eeRegEmEditorUsers, "MyMacro", "Count", 0 );
editor.WriteProfileInt( eeRegEmEditorUsers, "MyMacro", "Count", n + 1 );
```

## バージョン

EmEditor Professional Version 8.00 以上で利用できます。
