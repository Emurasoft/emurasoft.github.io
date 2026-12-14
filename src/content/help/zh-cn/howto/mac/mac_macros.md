# Mac 上的宏

EmEditor for Mac 可以运行与 EmEditor for Windows 相同的宏，并使用[宏参考](../../macro/index)中说明的相同对象、属性和方法。本页面列出在 Mac 上的不同之处。

## 语言

- 宏使用 JavaScript，文件扩展名为 `.jsee`。EmEditor for Mac 使用 macOS 的 JavaScript 引擎 JavaScriptCore 运行它们。
- VBScript 和 Windows 的其他脚本语言不可用。`.vbee` 宏无法运行。
- `#language = "v8"` 不可用。请省略该行，或使用 `#language = "JavaScript"`。
- `#include` 有效。`#async` 无效：宏始终运行到结束后 EmEditor 才会继续。
- 如果宏文件包含 ASCII 以外的字符，请将其保存为带签名 (BOM) 的 UTF-8 或 UTF-16。

## Windows 的对象

Mac 没有 ActiveX (COM) 对象，但 EmEditor 提供了宏最常用的那些对象：

对象 | 在 Mac 上
--|--
`alert`, `confirm`, `prompt`, `Sleep`, `Quit` | 可用
`Enumerator` | 可用
`new ActiveXObject("Scripting.FileSystemObject")` | 常用方法：`FileExists`、`FolderExists`、`OpenTextFile`、`CreateTextFile`、`GetFile`、`CopyFile`、`MoveFile`、`DeleteFile`、`CreateFolder`、`DeleteFolder`、`BuildPath`、`GetFileName`、`GetParentFolderName`、`GetTempName` 以及 `GetSpecialFolder(2)`（临时文件夹）
`new ActiveXObject("ADODB.Stream")` | 仅文本模式
`new ActiveXObject("MSXML2.DOMDocument")` | 仅 `loadXML` 和 `parseError`
其他任何 `ActiveXObject` | 不支持；宏会因错误而停止
`WScript` | 仅 `WScript.Echo`
`shell.SendKeys` | 不支持
`shell.Run` | 打开文件或 App，或在 EmEditor 的沙盒中运行程序

当宏使用了不可用的功能时，宏会停止并显示消息，说明该功能“is not supported on the Mac”（在 Mac 上不受支持）。

## 其他区别

- **路径。** 路径中的反斜杠会被视为斜杠，`~` 是你的个人文件夹。没有驱动器号，也没有 UNC 路径。
- **文件和文件夹。** 宏只能读写 EmEditor 可以使用的文件和文件夹。请参阅 [Mac 上的文件、文件夹和权限](mac_files_permissions)。
- **`editor.ExecuteCommandByID`。** EmEditor for Mac 没有的命令不执行任何操作。
- **`editor.ExecutePlugin`。** 适用于 EmEditor 附带的插件，使用其 Windows 文件名，例如 `"WordCount.dll"`。
- **`editor.Version`。** 返回 EmEditor for Mac 的版本，它不是 EmEditor for Windows 的版本。
- **`editor.GetProfileInt`、`GetProfileString`、`WriteProfileInt`、`WriteProfileString`。** Mac 没有注册表。使用 `eeRegCommon` 时，Windows 通用设置的名称会映射到 Mac 的设置。其他值保存在仅供宏使用的存储中。
- **`document.Config`。** EmEditor for Mac 没有的设置，其属性无法读取或写入。
- **编码。** 系统默认编码 (`eeEncodingSystemDefault`) 为 UTF-8。
- **`shell.FindWindow`、`shell.ForegroundWindow`。** 只能找到 EmEditor 的窗口。
- **`shell.GetKeyState`。** Alt 键是 ⌥ (Option)，Windows 键是 ⌘ (Command)。

## 编写适用于两个平台的宏

环境变量 `OS` 在 Windows 上为 `Windows_NT`，在 Mac 上未设置：

```javascript
var isWindows = shell.GetEnv("OS") == "Windows_NT";
if (isWindows) {
    // Windows only
} else {
    // Mac
}
```

## 录制和运行宏

**宏** 菜单的工作方式与在 Windows 上相同：**开始/停止录制** (⌃⇧R)、**运行** (⌃⇧P)、**另存为**、**选择**、**编辑**、**自定义** 和 **我的宏**。

- **我的宏** 中的宏位于[设置文件夹](mac_settings)的 `Macros` 文件夹中。你可以在 **宏** 菜单的选项中更改该文件夹。
- **宏** 工具栏显示 **我的宏** 中的宏。{{pro}}
- 命令行的 `/mf` 选项在 Mac 上不会运行宏。
- AI 应用可以通过 [EmEditor MCP 服务器](../mcp/index)的 `RunMacro` 工具运行宏。
