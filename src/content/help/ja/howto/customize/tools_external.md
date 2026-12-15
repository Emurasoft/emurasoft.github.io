# 外部ツールの定義例

次の例の \[アイコン ファイル\] は、[\[外部ツールのプロパティ\] ダイアログ ボックス](../../dlg/tools/properties/index) で \[カスタム アイコン\] をチェックしてから、\[アイコン抽出元ファイル名\] に指定するファイルです。

- Microsoft Edge を開く

\[コマンド\] C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe

\[引数\] "$(Path)"

\[初期フォルダー\] $(Dir)

\[アイコン ファイル\] C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe

\[ファイルを保存する\] をチェック

- エクスプローラーを開く

\[コマンド\] %WinDir%\\explorer.exe

\[引数\] $(Dir)

\[初期フォルダー\] $(Dir)

\[アイコン ファイル\] %WinDir%\\explorer.exe

- コマンド プロンプトを開く

\[コマンド\] %WinDir%\\system32\\cmd.exe

\[引数\] $(Dir)

\[初期フォルダー\] $(Dir)

\[アイコン ファイル\] %WinDir%\\system32\\cmd.exe

- Visual C++ でコンパイル

\[コマンド\] %WinDir%\\system32\\cmd.exe

\[引数\] /k "C:\\Program Files\\Microsoft Visual Studio\\2022\\Community\\VC\\Auxiliary\\Build\\vcvars64.bat"&&cl $(Path)

\[初期フォルダー\] $(Dir)

\[アイコン ファイル\] C:\\Program Files\\Microsoft Visual Studio\\2022\\Community\\Common7\\IDE\\devenv.exe

\[ファイルを保存する\] をチェック

- 関連付けられたファイルを実行

\[コマンド\] $(Path)

\[引数\]

\[初期フォルダー\] $(Dir)

\[アイコン ファイル\]

\[ファイルを保存する\] をチェック

- Google でカーソル位置の単語 (または選択した文字列) を検索

\[コマンド\] https://www.google.com/search?q=$(CurText)

\[引数\]

\[初期フォルダー\]

\[アイコン ファイル\]

\[コマンド\]、\[引数\]、\[初期フォルダー\] には、次のあらかじめ定義された引数を使うことができます。

$(Path) ファイルの完全パス名

$(Dir) ファイルのフォルダー

$(Filename) 拡張子を除くファイル名

$(Ext) ファイルの拡張子

$(CurLine) カーソル位置の論理行番号

$(CurText) テキストが選択されている場合は選択した文字列、選択されていない場合はカーソル位置の単語

その他、%WinDir% などの環境変数が利用できます。
