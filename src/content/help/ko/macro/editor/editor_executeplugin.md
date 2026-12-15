# ExecutePlugin 메서드 (Editor 개체)

지정한 플러그 인을 실행합니다.

### \[JavaScript\]

```javascript
nResult = editor.ExecutePlugin( strPluginFileName[, nFlags[, nParam[, strParam]]] );
```

### \[VBScript\]

```vbscript
nResult = editor.ExecutePlugin( strPluginFileName[, nFlags[, nParam[, strParam]]] )
```

## 매개 변수

`strPluginFileName`

플러그 인 파일 이름을 지정합니다.

`nFlags`

다음 값의 조합을 지정합니다. eePluginExecuteCommand, eePluginUserMessage, eePluginQueryStatus는 서로 배타적으로 지정해야 합니다. 생략하면 eePluginExecuteCommand가 지정됩니다.

|     |     |
| --- | --- |
| eePluginExecuteCommand | 사용자가 플러그 인 명령을 선택한 것처럼 플러그 인을 실행합니다. 이 값을 지정하면 nParam 및 strParam 매개 변수는 무시됩니다. |
| eePluginUserMessage | nParam 및 strParam 매개 변수를 사용하여 플러그 인에 메시지를 보냅니다. |
| eePluginQueryStatus | 플러그 인 상태를 검색합니다. 이 값을 지정하면 nParam 및 strParam 매개 변수는 무시됩니다. |
| eePluginAbsolutePath | strPluginFileName에 파일의 전체 경로가 포함됩니다. 이 플래그를 지정하지 않으면 플러그 인은 기본 플러그 인 폴더, 즉 EmEditor 설치 폴더의 PlugIns 하위 폴더에 있어야 합니다. |

`nParam`

플러그 인에 보낼 정수 매개 변수를 지정합니다. 매개 변수의 의미는 각 플러그 인에 따라 다릅니다. 생략하면 0이 지정됩니다.

`strParam`

플러그 인에 보낼 문자열 매개 변수를 지정합니다. 매개 변수의 의미는 각 플러그 인에 따라 다릅니다. 생략하면 빈 문자열이 지정됩니다.

## 반환 값

플러그 인을 찾을 수 없거나 플러그 인을 실행할 수 없으면 오류가 발생합니다. 그렇지 않은 경우 eePluginExecuteCommand를 지정하면 반환 값은 0입니다. eePluginUserMessage를 지정하면 반환 값의 의미는 각 플러그 인에 따라 다릅니다. eePluginQueryStatus를 지정하면 메서드는 다음 값의 조합을 반환합니다.

|     |     |
| --- | --- |
| eeStatusEnabled | 플러그 인이 사용 가능합니다. |
| eeStatusLatched | 플러그 인이 선택되어 있습니다. |

## 예시

### \[JavaScript\]

```javascript
editor.ExecutePlugin( "Snippets.dll", eePluginUserMessage, 0, "<${1:p}>${2:${SelText}}</$1>$0" );
editor.ExecutePlugin( "Snippets.dll", eePluginUserMessage, 1, "General\\Date");
editor.ExecutePlugin( "Snippets.dll", eePluginUserMessage, 2, "/General/Date" );
```

### \[VBScript\]

```vbscript
editor.ExecutePlugin "Snippets.dll", eePluginUserMessage, 0, "<${1:p}>${2:${SelText}}</$1>$0"
editor.ExecutePlugin "Snippets.dll", eePluginUserMessage, 1, "General" & Chr(92) & "Date"
editor.ExecutePlugin "Snippets.dll", eePluginUserMessage, 2, "/General/Date"
```

## 버전

EmEditor Professional 버전 15.5 이상에서 지원됩니다.
