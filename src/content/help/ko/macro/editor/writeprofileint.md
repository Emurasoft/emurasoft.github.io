# WriteProfileInt 메서드 (Editor 개체)

EmEditor 설정에 따라 레지스트리 또는 INI 파일에 정수 값을 설정합니다.

### \[JavaScript\]

```javascript
editor.WriteProfileInt( nKey, strConfig, strEntry, nData );
```

### \[VBScript\]

```vbscript
editor.WriteProfileInt nKey, strConfig, strEntry, nData
```

## 매개 변수

`nKey`

키를 지정하려면 다음 값 중 하나를 지정합니다. eeRegConfig, eeRegEmEditorPlugins, eeRegEmEditorUsers는 키를 지정하기 위해 `strConfig` 매개 변수가 필요합니다.

|     |     |
| --- | --- |
| eeRegCommon | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditor v3\\Common 또는 eeCommon.ini\\\[Common\] |
| eeRegRegist | HKEY\_CURRENT\_USER\\Software\\EmSoft\\Regist 또는 eeCommon.ini\\\[Regist\] |
| eeRegLMCommon | HKEY\_LOCAL\_MACHINE\\SOFTWARE\\EmSoft\\EmEditor v3\\Common 또는 eeLM.ini\\\[Common\] |
| eeRegLMRegist | HKEY\_LOCAL\_MACHINE\\SOFTWARE\\EmSoft\\Regist 또는 eeLM.ini\\\[Regist\] |
| eeRegConfig | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditor v3\\Config\\(strConfig) 또는 eeConfig.ini\\\[(strConfig)\] |
| eeRegEmEditorPlugins | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditorPlugIns\\(strConfig) 또는 eePlugins.ini\\\[(strConfig)\] |
| eeRegEmEditorUsers | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditorUsers\\(strConfig) 또는 eeUsers.ini\\\[(strConfig)\] |

`strConfig`

eeRegConfig, eeRegEmEditorPlugins 또는 eeRegEmEditorUsers를 선택한 경우 키를 지정하기 위한 추가 문자열을 지정합니다.

`strEntry`

쓸 값의 이름을 지정합니다.

`nData`

저장할 데이터를 지정합니다.

## 예시

### \[JavaScript\]

다음 예시는 매크로가 실행된 횟수를 셉니다.

```javascript
n = editor.GetProfileInt( eeRegEmEditorUsers, "MyMacro", "Count", 0 );
editor.WriteProfileInt( eeRegEmEditorUsers, "MyMacro", "Count", n + 1 );
```

## 버전

EmEditor Professional 버전 8.00 이상에서 지원됩니다.
