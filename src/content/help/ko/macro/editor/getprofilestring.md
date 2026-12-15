# GetProfileString 메서드 (Editor 개체)

EmEditor 설정에 따라 레지스트리 또는 INI 파일에서 지정한 항목의 문자열 값을 검색합니다.

### \[JavaScript\]

```javascript
str = editor.GetProfileString( nKey, strConfig, strEntry, strDefault );
```

### \[VBScript\]

```vbscript
str = editor.GetProfileString( nKey, strConfig, strEntry, strDefault )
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

`strDefault`

값을 찾을 수 없거나 검색할 수 없는 경우의 기본값을 지정합니다.

## 예시

이 예시는 64비트 정수 값을 검색하는 방법을 보여 줍니다.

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

## 버전

EmEditor Professional 버전 8.00 이상에서 지원됩니다.
