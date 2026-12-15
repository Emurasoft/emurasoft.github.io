# Windows Script Host のオブジェクトを利用 (特長)

EmEditor マクロは、Windows Script Host (WSH) と同じスクリプト エンジン (JScript と VBScript) で実行されるため、Windows の様々な COM オブジェクトが利用できます。例えば、RegExp オブジェクトを利用して正規表現による文字列操作を行ったり、FileSystemObject オブジェクトを使ってファイル操作を行ったり、WshShell オブジェクトを使ってショートカットやレジストリの操作を行ったり、WshNetwork オブジェクトを使ってネットワーク操作を行うことができます。さらに、Word や Excel などのオートメーションに対応した外部アプリケーションを起動して EmEditor の文書内容を貼り付けて印刷するというような操作をマクロから実行できます。

## 注意

- マクロは EmEditor 自身が実行するため、Windows Script Host の WScript オブジェクトは利用できません。
- V8 は ActiveXObject をサポートしていないため、V8 エンジンで実行するマクロでは COM オブジェクトを利用できません。COM オブジェクトが必要なマクロでは、V8 を選択しないでください。
- Mac では、これらのオブジェクトの一部だけを利用できます。詳しくは、[Mac のマクロ](../../howto/mac/mac_macros) を参照してください。
