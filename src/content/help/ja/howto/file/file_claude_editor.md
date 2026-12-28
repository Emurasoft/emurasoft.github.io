# EmEditor を Claude Code のエディターとして使う

Claude Code の[対話モード](https://code.claude.com/docs/ja/interactive-mode)で Ctrl+G を押すと、メモ帳が開いてプロンプトのテキストを編集できます。次の手順に従うと、Ctrl+G で開くエディターを EmEditor に変更できます。

1. Claude Code を終了します。
2. EmEditor が `PATH` に含まれていることを確認します。デスクトップ インストーラー版を使用している場合は、すでに設定されているはずです。ポータブル版を使用している場合は、次の手順で `PATH` を設定します。
   1. Windows のスタート メニューを開き、**環境変数**を検索して、**環境変数を編集**を選択します。
   2. **システムのプロパティ**が表示された場合は、**環境変数**ボタンをクリックします。
   3. **ユーザー環境変数**の一覧で **Path** を選択し、**編集**をクリックします。
   4. **新規**をクリックし、EmEditor のインストール フォルダーのパスを貼り付けます。
   5. 開いている各ウィンドウで **OK** をクリックして保存します。
   6. 新しい `PATH` を反映するために、ターミナルを閉じてもう一度開きます。
3. EmEditor で `%USERPROFILE%\.claude\settings.json` ファイルを開きます。
4. `env` セクションに `VISUAL` 変数を追加します。

```json
{
  "env": {
    "VISUAL": "emeditor -sp"
  }
}
```

   - `"env"` セクションがすでにある場合は、その中に `"VISUAL": "emeditor -sp"` の行を追加し、直前の行がカンマで終わっていることを確認します。
   - `"env"` セクションがない場合は、上のブロック全体を追加します。ファイルに他の設定がすでにある場合は、カンマで区切って `"env"` を並べて追加します。
   - ファイルを保存します。
5. Claude Code を実行します。Ctrl+G を押すと、EmEditor が開きます。開いた文書にテキストを入力して保存し、EmEditor を閉じます。入力したテキストが Claude Code の入力ボックスに表示されます。

## トラブルシューティング

- **Claude Code で Ctrl+G を押しても EmEditor が開かない場合:** ターミナルを開き、`emeditor` を実行します。EmEditor が起動すれば、`PATH` は正しく設定されています。起動しない場合は、手順 2 を参照してください。
- **`PATH` は正しいのに Ctrl+G で EmEditor が開かない場合:** `VISUAL` の値を `emeditor.exe` のフル パスに変更します。JSON では、バックスラッシュ (`\`) を 2 つ重ねてエスケープする必要があります。たとえば、次のように指定します。

```json
{
  "env": {
    "VISUAL": "C:\\path_to\\EmEditor\\EmEditor.exe -sp"
  }
}
```

## 関連項目

- [EmEditor を Git のエディターとして使用するには](file_git_editor)
- [EmEditor MCP サーバー](../mcp/index)
