# ターミナルで emeditor コマンドを使用するには

EmEditor for Mac には、ターミナルから EmEditor でファイルを開く `emeditor` コマンドが付属しています。オプションは Windows の `EmEditor.exe` と同じで、[コマンド ラインを指定するには](../file/file_commandline)で説明しています。

## コマンドを設定するには

1. EmEditor が \[アプリケーション\] フォルダーにあり、そこから開いていることを確認します。
2. \[EmEditor\] メニューの \[コマンドラインツールをインストール\] を選択します。
3. \[コマンドをコピー\] をクリックし、コマンドをターミナルに貼り付けて実行します。ターミナルでパスワードの入力を求められます。

このコマンドは、アプリ内の `emeditor` コマンドへのリンクを `/usr/local/bin` に作成します。

```text
sudo mkdir -p /usr/local/bin && sudo ln -sf '/Applications/EmEditor.app/Contents/Resources/bin/emeditor' /usr/local/bin/emeditor
```

EmEditor をディスク イメージまたはダウンロードしたフォルダーから実行している場合、\[コマンドラインツールをインストール\] は、先に EmEditor を \[アプリケーション\] フォルダーに移動するように求めます。

## コマンドを使用するには

```text
emeditor [オプション] [ファイル ...]
```

- オプションは、Windows と同じように `/` または `-` で始めます。例: `emeditor /l 150 /cl 3 file.txt`
- `emeditor -h` でオプションの一覧を表示します。
- `--` はオプションの終わりを示します。`-` で始まるファイル名を指定できます。
- ファイルを指定しない場合は、EmEditor が前面に表示されます。
- ファイルが存在しない場合は、作成するかどうかを確認します。`/ncp` を指定すると、確認せずに作成します。

### 例

```text
emeditor file.txt
emeditor /l 150 file.txt
emeditor /r /cp 932 file.txt
emeditor /cmp old.txt new.txt
emeditor /csv TSV data.txt
emeditor /fast huge.log
emeditor /fi needle /fr ~/src/*.txt
emeditor /cps 65001 /slf /sa out.txt in.txt
```

## Mac で使用できるオプション

目的 | オプション
--|--
ファイルを開く | `/l`, `/cl`, `/r`, `/rh`, `/cp`, `/c`, `/csv`, `/fast`, `/tail`, `/nr`, `/ncp`, `/ng`, `/pos`, `/fh`, `/ims`, `/rr`, `/eesln`
新規文書、ダイアログ ボックス | `/n`, `/od`, `/i`, `/iq`, `/iqr`
閉じる | `/ca`, `/car`, `/sca`
比較 | `/cmp`
印刷 | `/p`
変換して保存 | `/sa`, `/cps`, `/ss+`, `/ss-`, `/scrlf`, `/scr`, `/slf`
ワークスペース | `/ws`, `/wsf`, `/wss`, `/wsse`, `/wssf`, `/wssef`, `/clw`
ファイルから検索、ファイルから置換 | `/fi`, `/fc`, `/fr`, `/x`, `/fw`, `/fd`, `/max`, `/fu`, `/fn`, `/fn2` ～ `/fn6`, `/uob`, `/gcf`, `/gib`, `/ffminmd`, `/ffmaxmd`, `/extla`, `/extlb`, `/extsep`, `/rw`, `/bk`, `/ko`
開いたファイル内の検索と置換 | `/ff`, `/mc`, `/ri`, `/rw`, `/rc`, `/fw`, `/x`
MCP サーバー | `/mcp`

`/mcp` は、AI アプリが EmEditor MCP サーバーを開始するために使用します。EmEditor for Mac v26.5.1 以降が必要です。[EmEditor MCP サーバー](../mcp/index#mcp-command)を参照してください。

## Windows との違い

- `/pos` は、メイン画面の左上隅からのポイント数で指定します。
- `/p` は、プリント ダイアログを表示せずに既定のプリンターで印刷します。
- `/fi` または `/fc` でフォルダーを初めて検索する時、EmEditor はフォルダーの選択を求めます。[Mac のファイル、フォルダー、アクセス許可](mac_files_permissions)を参照してください。
- 次のオプションは、Mac では効果がありません: `/mf` (マクロの実行)、`/sp` (別プロセス)、`/act`、`/cd`、`/di`、`/layout`、`/hide`、`/ti`、`/eh`、`/ne`、`/fhf`、`/fzy`、`/xnr`、およびトレイ アイコン、ジャンプ リスト、登録に関するオプション (`/register`、`/regkey` など)。
