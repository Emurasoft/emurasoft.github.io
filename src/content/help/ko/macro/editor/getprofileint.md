# GetProfileInt 메서드 (Editor 개체)

EmEditor 설정에 따라 레지스트리 또는 INI 파일에서 지정한 항목의 정수 값을 검색합니다.

### \[JavaScript\]

```javascript
n = editor.GetProfileInt( nKey, strConfig, strEntry, nDefault );
```

### \[VBScript\]

```vbscript
n = editor.GetProfileInt( nKey, strConfig, strEntry, nDefault )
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

검색할 값의 이름을 지정합니다.

`nDefault`

값을 찾을 수 없거나 검색할 수 없는 경우의 기본값을 지정합니다. 이 항목에 대한 EmEditor의 기본값을 검색하려면 `eeQueryDefault`를 지정합니다. EmEditor에 해당 항목이 없으면 오류가 발생합니다.

## 예시

### \[JavaScript\]

다음 예시는 매크로가 WriteProfileInt 메서드로 저장한 숫자를 표시합니다.

```javascript
n = editor.GetProfileInt( eeRegEmEditorUsers, "MyMacro", "Count", 0 );
alert( n );
```

## 버전

EmEditor Professional 버전 8.00 이상에서 지원됩니다.
