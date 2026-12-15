# WriteProfileString メソッド (Editor オブジェクト)

EmEditor の設定に応じて、レジストリまたは INI ファイルに、文字列値を設定します。

### \[JavaScript\]

```javascript
editor.WriteProfileString( nKey, strConfig, strEntry, strData [ , nType ] );
```

### \[VBScript\]

```vbscript
editor.WriteProfileString nKey, strConfig, strEntry, strData [ , nType ]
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
| eeRegConfig | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditor v3\\Config\\(pszConfig) または eeConfig.ini\\\[(pszConfig)\] |
| eeRegEmEditorPlugins | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditorPlugIns\\(pszConfig) または eePlugins.ini\\\[(pszConfig)\] |
| eeRegEmEditorUsers | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditorUsers\\(pszConfig) または eeUsers.ini\\\[(pszConfig)\] |

`strConfig`

eeRegConfig、eeRegEmEditorPlugins または eeRegEmEditorUsers が選択されたとき、キーを指定するための追加の文字列を指定します。

`strEntry`

保存する値の名前を指定します。

`strData`

保存するデータを指定します。

`nType`

データ タイプを指定します。これは 0 または次の値を指定することができます。0 を指定するか省略すると、普通の文字列を指定することになります。その他の値を指定すると、エラーが発生します。

|     |     |
| --- | --- |
| eeRegQWord | データは文字列で表現された 64 ビット整数です。文字列が「0x」で始まると整数は16進数とみなされ、それ以外の場合は10進数とみなされます。 |

## 例

この例は、64 ビット整数を書き込む方法を説明します。

### \[JavaScript\]

```javascript
nLow = 0x02000183;
nHigh = 0x00000004;
s64 = "0x" + nHigh.toString(16) + ("00000000" + nLow.toString(16)).slice(-8);
editor.WriteProfileString( eeRegCommon, "", "FindFlag", s64, eeRegQWord );
```

## バージョン

EmEditor Professional Version 8.00 以上で利用できます。
