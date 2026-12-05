# EmEditor MCP サーバー

MCP (Model Context Protocol) を使用すると、AI アプリを外部サービスに接続できます。EmEditor は、AI アプリが EmEditor の情報にアクセスできるようにする MCP サーバーを提供します。

## EmEditor ヘルプ ページ MCP

[EmEditor ヘルプ ページ MCP サーバー](https://github.com/Emurasoft/emeditor-help-mcp) (MCP サーバー名 `emeditor-help-mcp`) は、[help.emeditor.com](https://help.emeditor.com) でホストされている EmEditor のヘルプ ページへのアクセスを提供します。ヘルプ ページを検索するツールと、ヘルプ ページを読むツールの 2 つがあります。

この MCP サーバーを AI アプリで使用すると、AI はインターネット全体の検索ツールよりも正確に EmEditor 関連の質問に回答できます。

サーバーは `https://help.emeditor.com/mcp` でホストされています。接続に認証は必要なく、Streamable HTTP トランスポート プロトコルを使用します。

## この MCP サーバーの追加

お使いの AI アプリに応じて、以下の手順に従ってください。

### EmEditor の AIとチャット

[AIとチャット](../plugin/plugin_chat_with_ai)には EmEditor ヘルプ ページ MCP コネクタがあらかじめ組み込まれています。コネクタを有効にするだけで使用を開始できます。

1. EmEditor で AIとチャットを開きます。AIとチャットがインストールされていない場合は、[こちらの手順](../plugin/plugin_chat_with_ai)を参照してください。
2. AIとチャットで、サイド バーの上部にある **⚙️** ボタンをクリックし、**設定**を選択します。**MCP コネクタ** ページに移動します。
3. **EmEditor ヘルプ ページ**を有効にします。コネクタは新しいチャットで使用できるようになります。

### Claude

1. **設定** > **コネクタ** を開きます。
2. **追加**をクリックします。
3. **カスタム コネクタの追加**で、名前を `EmEditor Help Pages` に設定し、サーバー URL を `https://help.emeditor.com/mcp` に設定します。**続行**をクリックします。
4. **認証**で **サインインなし**を選択し、**追加**をクリックします。
5. コネクタのページで、プロンプトが表示されたら **接続**をクリックします。

### Claude Code

ターミナルで次のコマンドを実行します。

```bash
claude mcp add --transport http emeditor-help-pages https://help.emeditor.com/mcp
```

### ChatGPT

1. **設定** > **セキュリティとログイン** に移動します。
2. **開発者モード**を有効にします。
3. **設定**を閉じて、**プラグイン** ページに移動します。
4. **+** をクリックし、**アプリを作成**をクリックします。
5. **MCP アプリを作成**をクリックします。
6. **新しいプラグイン**で、次のフィールドを設定してから **作成**をクリックします。
   - **名前**: `EmEditor Help Pages`
   - **接続**: `https://help.emeditor.com/mcp`
   - **認証**: **認証なし**
   - 下部の免責事項を確認します。

### その他のアプリ

上記に一覧されていないアプリでは、MCP サーバーを追加する手順を参照してください。プロンプトが表示されたら、次の接続情報を使用します。

- **名前**: `EmEditor Help Pages`
- **サーバー URL**: `https://help.emeditor.com/mcp`
- **認証の種類**: 認証なし
- **トランスポート プロトコル**: Streamable HTTP

## チャット アプリで MCP サーバーを使用する

アプリで MCP コネクタを有効にしたら、EmEditor に関する質問をしてみてください。例:

> EmEditor の AIとチャットとは何ですか？

応答を生成している間、AI が EmEditor ヘルプ ページ コネクタを使用して情報を取得していることを示すメッセージがアプリに表示される場合があります。応答には、ヘルプ ページから直接取得した、そのトピックに関する正確で最新の情報が含まれるはずです。
