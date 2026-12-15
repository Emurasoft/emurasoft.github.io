# Mac의 매크로

EmEditor for Mac은 EmEditor for Windows와 같은 매크로를 실행하며, [매크로 참조](../../macro/index)에 설명된 것과 같은 개체, 속성, 메서드를 사용합니다. 이 페이지에서는 Mac에서 다른 점을 설명합니다.

## 언어

- 매크로는 JavaScript이며 파일 확장명은 `.jsee`입니다. EmEditor for Mac은 macOS의 JavaScript 엔진인 JavaScriptCore로 매크로를 실행합니다.
- VBScript와 Windows의 기타 스크립트 언어는 사용할 수 없습니다. `.vbee` 매크로는 실행되지 않습니다.
- `#language = "v8"`은 사용할 수 없습니다. 이 줄을 빼거나 `#language = "JavaScript"`를 사용하십시오.
- `#include`는 작동합니다. `#async`는 효과가 없습니다. 매크로는 항상 끝까지 실행된 후에 EmEditor가 계속 진행합니다.
- 매크로 파일에 ASCII 이외의 문자가 포함되어 있으면 서명(BOM)이 있는 UTF-8 또는 UTF-16으로 저장하십시오.

## Windows의 개체

Mac에는 ActiveX(COM) 개체가 없지만, EmEditor는 매크로에서 가장 많이 사용되는 개체를 제공합니다.

개체 | Mac에서
--|--
`alert`, `confirm`, `prompt`, `Sleep`, `Quit` | 사용 가능
`Enumerator` | 사용 가능
`new ActiveXObject("Scripting.FileSystemObject")` | 일반적인 메서드: `FileExists`, `FolderExists`, `OpenTextFile`, `CreateTextFile`, `GetFile`, `CopyFile`, `MoveFile`, `DeleteFile`, `CreateFolder`, `DeleteFolder`, `BuildPath`, `GetFileName`, `GetParentFolderName`, `GetTempName`, `GetSpecialFolder(2)`(임시 폴더)
`new ActiveXObject("ADODB.Stream")` | 텍스트 모드만
`new ActiveXObject("MSXML2.DOMDocument")` | `loadXML` 및 `parseError`만
기타 모든 `ActiveXObject` | 지원되지 않음. 매크로가 오류로 중지됩니다.
`WScript` | `WScript.Echo`만
`shell.SendKeys` | 지원되지 않음
`shell.Run` | 파일이나 앱을 열거나 EmEditor의 샌드박스에서 프로그램을 실행합니다.

매크로가 사용할 수 없는 기능을 사용하면 "Mac에서는 지원되지 않습니다"라는 메시지와 함께 매크로가 중지됩니다.

## 기타 차이점

- **경로.** 경로의 백슬래시는 슬래시로 읽히며, `~`는 홈 폴더입니다. 드라이브 문자나 UNC 경로는 없습니다.
- **파일과 폴더.** 매크로는 EmEditor가 사용할 수 있는 파일과 폴더만 읽고 쓸 수 있습니다. [Mac의 파일, 폴더 및 권한](mac_files_permissions)을 참조하십시오.
- **`editor.ExecuteCommandByID`.** EmEditor for Mac에 없는 명령은 아무 작업도 하지 않습니다.
- **`editor.ExecutePlugin`.** EmEditor에 포함된 플러그 인에 대해 `"WordCount.dll"`처럼 Windows 파일 이름으로 작동합니다.
- **`editor.Version`.** EmEditor for Windows의 버전이 아니라 EmEditor for Mac의 버전을 반환합니다.
- **`editor.GetProfileInt`, `GetProfileString`, `WriteProfileInt`, `WriteProfileString`.** Mac에는 레지스트리가 없습니다. `eeRegCommon`을 사용하면 Windows 공통 설정의 이름이 Mac의 설정에 매핑됩니다. 그 밖의 값은 매크로 전용 저장소에 보관됩니다.
- **`document.Config`.** EmEditor for Mac에 없는 설정의 속성은 읽거나 쓸 수 없습니다.
- **인코딩.** 시스템 기본 인코딩(`eeEncodingSystemDefault`)은 UTF-8입니다.
- **`shell.FindWindow`, `shell.ForegroundWindow`.** EmEditor의 창만 찾습니다.
- **`shell.GetKeyState`.** Alt 키는 ⌥ (Option), Windows 키는 ⌘ (Command)입니다.

## 두 플랫폼 모두를 위한 매크로를 작성하려면

환경 변수 `OS`는 Windows에서는 `Windows_NT`이며 Mac에서는 설정되어 있지 않습니다.

```javascript
var isWindows = shell.GetEnv("OS") == "Windows_NT";
if (isWindows) {
    // Windows only
} else {
    // Mac
}
```

## 매크로를 기록하고 실행하려면

**매크로** 메뉴는 Windows와 마찬가지로 작동합니다: **녹화 시작/중지**(⌃⇧R), **실행**(⌃⇧P), **다른 이름으로 저장**, **선택**, **편집**, **사용자 지정**, **내 매크로**.

- **내 매크로**의 매크로는 [설정 폴더](mac_settings)의 `Macros` 폴더에 있습니다. **매크로** 메뉴의 옵션에서 폴더를 변경할 수 있습니다.
- **매크로** 도구 모음에는 **내 매크로**의 매크로가 표시됩니다. {{pro}}
- 명령 줄의 `/mf` 옵션은 Mac에서 매크로를 실행하지 않습니다.
- AI 앱은 [EmEditor MCP 서버](../mcp/index)의 `RunMacro` 도구를 통해 매크로를 실행할 수 있습니다.
