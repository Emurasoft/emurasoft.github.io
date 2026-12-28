# EmEditor を Git のエディターとして使用するには {{win}}

メッセージを指定せずに `git commit` を実行すると、Git がエディターを開きます。このエディターを EmEditor に変更できます。

1. コマンド プロンプトまたは PowerShell を開き、次のコマンドを実行します。

```shell
git config --global core.editor "emeditor -sp"
```

2. 動作を確認するには、コミットする変更があるリポジトリで `git commit` を実行します。
3. EmEditor でメッセージを入力し、ファイルを保存して、EmEditor を閉じます。すると、Git がコミットを作成します。

`-sp` を指定すると、EmEditor が独立したプロセスとして起動し、ウィンドウを閉じるまで Git が待機します。このオプションは、最初に指定する必要があります。

## EmEditor が起動しない場合は

EmEditor が `PATH` に含まれていません。代わりに、次のように完全パスを指定します。

```shell
git config --global core.editor "'C:/Program Files/EmEditor/EmEditor.exe' -sp"
```

## 関連項目

- [EmEditor を Claude Code のエディターとして使う](file_claude_editor)
- [\[コミット リスト\] プラグインの使い方](../plugin/plugin_commit_list)
- [コマンド ラインを指定するには](file_commandline)
