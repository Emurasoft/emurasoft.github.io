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

1. Claude を開き、**プラグイン**に移動します。
2. **追加** > **マーケットプレイスの追加** をクリックし、**リポジトリから追加**を選択します。
3. `Emurasoft/claude-plugin` を入力します。必要に応じて **自動的に同期** を選択します。**同期**をクリックします。
4. **プラグイン** 一覧に戻ります。**EmEditor ヘルプ ページ** をクリックし、**セットアップを完了**をクリックします。**help** コネクタの **追加** をクリックします。既定のコネクタ設定で確認します。**help** コネクタの **接続** をクリックし、**完了**をクリックします。

プラグインは、同じアカウントでサインインした状態で次回セッションを開始すると、Claude Code に `emeditor-help-pages@synced` として読み込まれます。

### Claude Code

1. ターミナルでマーケットプレイスを追加します: `claude plugin marketplace add Emurasoft/claude-plugin`。
2. プラグインをインストールします: `claude plugin install emeditor-help-pages@emurasoft`。
3. 新しいセッションを開始するか、`/reload-plugins` を実行し、`help` サーバーが `/mcp` で接続されていることを確認します。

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
