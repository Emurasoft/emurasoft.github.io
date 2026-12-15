# WriteProfileString 메서드 (Editor 개체)

EmEditor 설정에 따라 레지스트리 또는 INI 파일에 문자열 값을 설정합니다.

### \[JavaScript\]

```javascript
editor.WriteProfileString( nKey, strConfig, strEntry, strData [ , nType ] );
```

### \[VBScript\]

```vbscript
editor.WriteProfileString nKey, strConfig, strEntry, strData [ , nType ]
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

`strData`

저장할 데이터를 지정합니다.

`nType`

데이터 형식을 지정합니다. 0 또는 다음 값을 지정할 수 있습니다. 0이거나 생략하면 일반 문자열 형식이 지정됩니다. 다른 값을 지정하면 오류가 발생합니다.

|     |     |
| --- | --- |
| eeRegQWord | 데이터는 문자열로 표현된 64비트 정수입니다. 문자열이 "0x"로 시작하면 16진수 정수로, 그렇지 않으면 10진수 정수로 간주됩니다. |

## 예시

이 예시는 64비트 정수 값을 쓰는 방법을 보여 줍니다.

### \[JavaScript\]

```javascript
nLow = 0x02000183;
nHigh = 0x00000004;
s64 = "0x" + nHigh.toString(16) + ("00000000" + nLow.toString(16)).slice(-8);
editor.WriteProfileString( eeRegCommon, "", "FindFlag", s64, eeRegQWord );
```

## 버전

EmEditor Professional 버전 8.00 이상에서 지원됩니다.
