# ExecuteMacro 메서드 (Editor 개체)

지정한 매크로를 실행합니다.

### \[JavaScript\]

```javascript
editor.ExecuteMacro( strMacroFileName[, nFlags] );
```

### \[VBScript\]

```vbscript
editor.ExecuteMacro strMacroFileName[, nFlags]
```

## 매개 변수

`strMacroFileName`

실행할 매크로 파일의 경로와 파일 이름, 또는 실행할 메모리상의 매크로 텍스트를 지정합니다.

`nFlags`

다음 값의 조합을 지정합니다. 생략하면 `strMacroFileName` 매개 변수는 매크로 파일의 경로와 파일 이름을 지정하며, 매크로의 종류는 파일 확장명에 따라 결정됩니다.

|     |     |
| --- | --- |
| eeRunFile | `strMacroFileName` 매개 변수가 매크로 파일의 경로와 파일 이름을 지정합니다. |
| eeRunText | `strMacroFileName` 매개 변수가 메모리상의 매크로 텍스트를 지정합니다. |
| eeMacroLangJScript | 매크로가 JScript입니다. |
| eeMacroLangV8 | 매크로가 V8입니다. |
| eeMacroLangVBScript | 매크로가 VBScript입니다. |
| eeMacroSyncOnly | 매크로를 동기적으로 실행합니다. |

## 반환 값

반환 값은 사용되지 않습니다.

## 예시

### \[JavaScript\]

```javascript
editor.ExecuteMacro( "E:\\Macros\\Macro.jsee", eeRunFile | eeMacroLangJScript );
editor.ExecuteMacro( "alert('Hello')", eeRunText | eeMacroLangJScript );
```

### \[VBScript\]

```vbscript
editor.ExecuteMacro "E:\Macros\Macro.jsee", eeRunFile Or eeMacroLangJScript
editor.ExecuteMacro "alert('Hello')", eeRunText Or eeMacroLangJScript
```

## 버전

EmEditor Professional 버전 17.0 이상에서 지원됩니다.
