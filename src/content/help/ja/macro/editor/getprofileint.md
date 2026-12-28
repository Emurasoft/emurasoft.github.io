# GetProfileInt メソッド (Editor オブジェクト)

EmEditor の設定に応じて、レジストリまたは INI ファイルから、指定する整数値を取得します。

### \[JavaScript\]

```javascript
n = editor.GetProfileInt( nKey, strConfig, strEntry, nDefault );
```

### \[VBScript\]

```vbscript
n = editor.GetProfileInt( nKey, strConfig, strEntry, nDefault )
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

取得する値の名前を指定します。

`nDefault`

値が見つからない場合や取得できない場合に備えて既定値を指定します。`eeQueryDefault` を指定すると、この項目の EmEditor の既定値を取得できます。EmEditor にない項目の場合は、エラーが発生します。

## 例

### \[JavaScript\]

次の例では、マクロが WriteProfileInt メソッドで保存した数値を表示します。

```javascript
n = editor.GetProfileInt( eeRegEmEditorUsers, "MyMacro", "Count", 0 );
alert( n );
```

## バージョン

EmEditor Professional Version 8.00 以上で利用できます。
