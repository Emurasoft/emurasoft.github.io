# Mac のマクロ

EmEditor for Mac は、EmEditor for Windows と同じマクロを実行できます。[マクロ リファレンス](../../macro/index)で説明しているオブジェクト、プロパティ、メソッドを同じように使用できます。このページでは、Mac で異なる点を説明します。

## 言語

- マクロは JavaScript で、ファイルの拡張子は `.jsee` です。EmEditor for Mac は、macOS の JavaScript エンジンである JavaScriptCore でマクロを実行します。
- VBScript など、Windows のほかのスクリプト言語は使用できません。`.vbee` のマクロは実行できません。
- `#language = "v8"` は使用できません。この行を削除するか、`#language = "JavaScript"` を使用してください。
- `#include` は動作します。`#async` は効果がなく、マクロは常に最後まで実行されてから EmEditor の処理が続行されます。
- マクロ ファイルに ASCII 以外の文字が含まれる場合は、Unicode サイン (BOM) 付きの UTF-8 または UTF-16 で保存してください。

## Windows のオブジェクト

Mac には ActiveX (COM) オブジェクトはありませんが、EmEditor は、マクロでよく使われるオブジェクトを用意しています。

オブジェクト | Mac での動作
--|--
`alert`, `confirm`, `prompt`, `Sleep`, `Quit` | 使用できます
`Enumerator` | 使用できます
`new ActiveXObject("Scripting.FileSystemObject")` | 主なメソッドを使用できます: `FileExists`, `FolderExists`, `OpenTextFile`, `CreateTextFile`, `GetFile`, `CopyFile`, `MoveFile`, `DeleteFile`, `CreateFolder`, `DeleteFolder`, `BuildPath`, `GetFileName`, `GetParentFolderName`, `GetTempName`, `GetSpecialFolder(2)` (一時フォルダー)
`new ActiveXObject("ADODB.Stream")` | テキスト モードのみ
`new ActiveXObject("MSXML2.DOMDocument")` | `loadXML` と `parseError` のみ
そのほかの `ActiveXObject` | サポートされません。マクロはエラーで停止します
`WScript` | `WScript.Echo` のみ
`shell.SendKeys` | サポートされません
`shell.Run` | ファイルまたはアプリを開くか、EmEditor のサンドボックス内でプログラムを実行します

マクロが使用できない機能を使うと、「is not supported on the Mac」というメッセージが表示されてマクロは停止します。

## そのほかの違い

- **パス。** パスの円記号 (バックスラッシュ) はスラッシュとして扱われ、`~` はホーム フォルダーを表します。ドライブ文字と UNC パスはありません。
- **ファイルとフォルダー。** マクロが読み書きできるのは、EmEditor が使用できるファイルとフォルダーだけです。[Mac のファイル、フォルダー、アクセス許可](mac_files_permissions)を参照してください。
- **`editor.ExecuteCommandByID`。** EmEditor for Mac にないコマンドは何も実行しません。
- **`editor.ExecutePlugin`。** EmEditor に付属のプラグインを、`"WordCount.dll"` のように Windows のファイル名で指定して実行できます。
- **`editor.Version`。** EmEditor for Mac のバージョンを返します。EmEditor for Windows のバージョンとは異なります。
- **`editor.GetProfileInt`、`GetProfileString`、`WriteProfileInt`、`WriteProfileString`。** Mac にはレジストリがありません。`eeRegCommon` を指定すると、Windows の共通設定の名前が Mac の設定に対応付けられます。そのほかの値は、マクロ専用の保存場所に保存されます。
- **`document.Config`。** EmEditor for Mac にない構成のプロパティは、読み書きできません。
- **エンコード。** システム既定エンコード (`eeEncodingSystemDefault`) は UTF-8 です。
- **`shell.FindWindow`、`shell.ForegroundWindow`。** EmEditor のウィンドウだけが見つかります。
- **`shell.GetKeyState`。** Alt キーは ⌥ (Option)、Windows キーは ⌘ (Command) です。

## 両方のプラットフォームで動作するマクロを書くには

環境変数 `OS` は、Windows では `Windows_NT` で、Mac では設定されていません。

```javascript
var isWindows = shell.GetEnv("OS") == "Windows_NT";
if (isWindows) {
    // Windows のみ
} else {
    // Mac
}
```

## マクロを記録、実行するには

\[マクロ\] メニューは、Windows と同じように動作します: \[記録/停止\] (⌃⇧R)、\[実行\] (⌃⇧P)、\[名前を付けて保存\]、\[選択\]、\[編集\]、\[カスタマイズ\]、\[マイ マクロ\]。

- \[マイ マクロ\] のマクロは、[設定フォルダー](mac_settings)の `Macros` フォルダーにあります。このフォルダーは、\[マクロ\] メニューのオプションで変更できます。
- \[マクロ\] ツール バーには、\[マイ マクロ\] のマクロが表示されます。{{pro}}
- コマンド ラインの `/mf` オプションは、Mac ではマクロを実行しません。
- AI アプリは、[EmEditor MCP サーバー](../mcp/index)の `RunMacro` ツールでマクロを実行できます。
