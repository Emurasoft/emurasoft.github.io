# EmEditor MCP サーバー

MCP (Model Context Protocol) を使用すると、AI アプリを外部サービスに接続できます。EmEditor は、AI アプリが EmEditor とその情報にアクセスできるようにする MCP サーバーを提供します。

## EmEditor MCP

EmEditor MCP サーバー (MCP サーバー名 `emeditor`) を使用すると、Claude などの AI アプリが EmEditor を操作できます。AI は、文書の読み取り、検索、編集、ファイルを開く、保存する、CSV ツールの使用、マクロの実行ができます。

このサーバーは EmEditor に組み込まれています。Windows では、**ChatAI** プラグインも必要です。ChatAI は Microsoft Store 版、`.appinstaller` 版、および `.msix` 版の EmEditor に含まれています。`.msi` インストーラー版またはポータブル版を使用している場合は、先に[プラグインをインストール](../plugin/plugin_chat_with_ai)してください。EmEditor for Mac では、プラグインは不要です。サーバーを開始するには、**カスタマイズ** > **AIオプション** で、**AI を有効にする** と **MCP サーバーを有効にする** をオンにします。サーバーはインターネット経由ではなくローカルで EmEditor に接続します。EmEditor が実行されていない場合、AI は `StartEmEditor` ツールで EmEditor を起動できます。その他のツールを使用するには、EmEditor が実行されている必要があります。サーバーは標準入出力 (stdio) トランスポートを使用し、MCP クライアントは EmEditor の `/mcp` オプションでサーバーを開始します。[サーバーを開始するコマンド](#mcp-command)を参照してください。EmEditor for Windows を管理者として実行している場合は、AI アプリも管理者として実行する必要があります。

### サーバーを開始するコマンド {#mcp-command}

AI アプリは、[`/mcp` オプション](../file/file_commandline#commandline-options)を付けて EmEditor を実行し、EmEditor MCP サーバーを開始します。`/mcp` は最初の引数として、小文字で指定する必要があります。

| EmEditor | コマンド | 引数 |
| --- | --- | --- |
| Microsoft Store 版、`.appinstaller` 版、`.msix` 版、`.msi` インストーラー版 | `emeditor.exe` | `/mcp` |
| ポータブル版 | EmEditor のフォルダーにある `EmEditor.exe` のフル パス | `/mcp` |
| EmEditor for Mac | `/Applications/EmEditor.app/Contents/MacOS/EmEditor` | `/mcp` |

- アプリが `emeditor.exe` を見つけられない場合は、アプリを再起動するか、フル パスを指定してください。Microsoft Store 版、`.appinstaller` 版、`.msix` 版では `C:\Users\Example\AppData\Local\Microsoft\WindowsApps\emeditor.exe`、`.msi` インストーラー版では通常 `C:\Users\Example\AppData\Local\Programs\EmEditor\EmEditor.exe` です。
- Mac で `/mcp` を使用するには、EmEditor for Mac v26.5.1 以降が必要です。v26.5.0 では、コマンドに `/Applications/EmEditor.app/Contents/Helpers/emeditor-mcp` を指定し、引数は指定しません。
- `/mcp` を指定すると、EmEditor のウィンドウは開きません。AI アプリを実行中の EmEditor に接続する `emeditor-mcp` が実行されます。

## EmEditor ヘルプ ページ MCP

[EmEditor ヘルプ ページ MCP サーバー](https://github.com/Emurasoft/emeditor-help-mcp) (MCP サーバー名 `emeditor-help-mcp`) は、[help.emeditor.com](https://help.emeditor.com) でホストされている EmEditor のヘルプ ページへのアクセスを提供します。ヘルプ ページを検索するツールと、ヘルプ ページを読むツールの 2 つがあります。

この MCP サーバーを AI アプリで使用すると、AI はインターネット全体の検索ツールよりも正確に EmEditor 関連の質問に回答できます。この MCP サーバーの応答は、EmEditor MCP が正確なマクロを書くのにも役立ちます。

サーバーは `https://help.emeditor.com/mcp` でホストされています。接続に認証は必要なく、Streamable HTTP トランスポート プロトコルを使用します。

## EmEditor MCP を有効にする

EmEditor MCP は、既定ではオフになっています。アプリを接続する前に、次の手順で EmEditor MCP を有効にしてください。

1. メニューの **AI** > **カスタマイズ** > **AIオプション** を選択します。
2. **AI を有効にする** と **MCP サーバーを有効にする** をオンにします。
3. お使いの AI アプリにサーバーを追加します。Claude、Claude Code、ChatGPT、その他のアプリの手順については、[MCP サーバーの追加](#adding-mcp-servers)を参照してください。

## MCP サーバーの追加 {#adding-mcp-servers}

お使いの AI アプリに応じて、以下の手順に従ってください。

### EmEditor の AIとチャット

[AIとチャット](../plugin/plugin_chat_with_ai)には、EmEditor と EmEditor ヘルプ ページの MCP コネクターがあらかじめ組み込まれています。コネクターを有効にするだけで使用を開始できます。**EmEditor** コネクターはエディターを操作するローカル サーバーで、**EmEditor ヘルプ ページ** コネクターはヘルプ ページを提供します。

1. EmEditor で AIとチャットを開きます。AIとチャットがインストールされていない場合は、[こちらの手順](../plugin/plugin_chat_with_ai)を参照してください。
2. AIとチャットで、サイド バーの上部にある **⚙️** ボタンをクリックし、**設定**を選択します。**MCP コネクター** ページに移動します。
3. **EmEditor** と **EmEditor ヘルプ ページ**を有効にします。コネクターは新しいチャットで使用できるようになります。

### Claude

1. Claude を開き、**プラグイン**に移動します。
2. **追加** > **マーケットプレイスの追加** をクリックし、**リポジトリから追加**を選択します。
3. `Emurasoft/claude-plugin` を入力します。必要に応じて **自動的に同期** を選択します。**同期**をクリックします。
4. **プラグイン** 一覧に戻ります。**EmEditor** をクリックし、**追加**をクリックします。これで EmEditor MCP サーバーがインストールされます。
5. **EmEditor ヘルプ ページ** をクリックし、**セットアップを完了**をクリックします。**help** コネクターの **追加** をクリックします。既定のコネクター設定で確認します。**help** コネクターの **接続** をクリックし、**完了**をクリックします。

プラグインは、同じアカウントでサインインした状態で次回セッションを開始すると、Claude Code に `emeditor-mcp@synced` と `emeditor-help-pages@synced` として読み込まれます。

EmEditor MCP サーバーを使用するには、EmEditor で **MCP サーバーを有効にする** をオンにしておく必要があります。EmEditor が実行されていない場合は、AI に起動を依頼してください。EmEditor を管理者として実行している場合は、Claude も管理者として実行する必要があります。

### Claude Code

1. ターミナルでマーケットプレイスを追加します。

```
claude plugin marketplace add Emurasoft/claude-plugin
```

2. プラグインをインストールします。

```
claude plugin install emeditor-mcp@emurasoft
claude plugin install emeditor-help-pages@emurasoft
```

3. 新しいセッションを開始するか、`/reload-plugins` を実行し、`emeditor` と `help` サーバーが `/mcp` で接続されていることを確認します。

EmEditor MCP サーバーを使用するには、EmEditor で **MCP サーバーを有効にする** をオンにしておく必要があります。EmEditor が実行されていない場合は、AI に起動を依頼してください。EmEditor を管理者として実行している場合は、Claude Code も管理者として実行する必要があります。

### ChatGPT

ChatGPT デスクトップ アプリは、ローカルの EmEditor MCP サーバーを開始できます。Web 版の ChatGPT では、EmEditor ヘルプ ページ MCP のみ使用でき、EmEditor MCP は使用できません。

1. ChatGPT デスクトップ アプリを開き、**編集** > **設定** > **プラグイン** に移動します。
2. **追加** > **MCP サーバーを追加** をクリックします。**名前** を `EmEditor` に設定し、**STDIO** を選択して、[サーバーを開始するコマンド](#mcp-command)に従ってコマンドと引数 (`/mcp`) を設定します。**保存**をクリックします。
3. もう一度 **サーバーを追加** をクリックします。**名前** を `EmEditor Help Pages` に設定し、**Streamable HTTP** を選択して、**URL** を `https://help.emeditor.com/mcp` に設定します。**保存**をクリックします。
4. **再起動**をクリックします。
5. 入力欄に `/mcp` と入力し、EmEditor と EmEditor Help Pages サーバーが接続されていることを確認します。

### その他のアプリ

上記に一覧されていないアプリでは、MCP サーバーを追加する手順を参照してください。プロンプトが表示されたら、次の接続情報を使用します。

EmEditor ヘルプ ページ MCP サーバーの場合:

- **名前**: `EmEditor Help Pages`
- **サーバー URL**: `https://help.emeditor.com/mcp`
- **認証の種類**: 認証なし
- **トランスポート プロトコル**: Streamable HTTP

EmEditor MCP サーバーの場合:

- **名前**: `EmEditor`
- **コマンド**: [サーバーを開始するコマンド](#mcp-command)を参照してください。
- **引数**: `/mcp`
- **トランスポート プロトコル**: stdio

EmEditor MCP サーバーを使用するには、EmEditor で **MCP サーバーを有効にする** をオンにしておく必要があります。EmEditor が実行されていない場合は、AI に起動を依頼してください。Windows では、アプリは EmEditor と同じ権限レベルで実行する必要があります。Mac では、サーバーは EmEditor が使用できるファイルとフォルダーだけを開くことができます。[Mac のファイル、フォルダー、アクセス許可](../mac/mac_files_permissions)を参照してください。

## チャット アプリで MCP サーバーを使用する

アプリで MCP コネクターを有効にしたら、EmEditor に関する質問をしてみてください。例:

> EmEditor の AIとチャットとは何ですか？

応答を生成している間、AI が EmEditor ヘルプ ページ コネクターを使用して情報を取得していることを示すメッセージがアプリに表示される場合があります。応答には、ヘルプ ページから直接取得した、そのトピックに関する正確で最新の情報が含まれるはずです。

## EmEditor MCP のセキュリティ

EmEditor MCP では、許可された接続だけが行われるように、いくつかの対策を講じています。

AI アプリが `/mcp` オプションを付けて EmEditor を実行すると、EmEditor は中継プログラム (shim) である `emeditor-mcp` を開始します。AI アプリは中継プログラムに MCP で接続し、中継プログラムは、Windows では名前付きパイプ、Mac では Unix ソケットを使用して、実行中の EmEditor に接続します。次の図は、Windows での接続を示しています。

```text
+----------+    MCP (stdio)    +------------------+   named pipe   +--------------+
|  AI app  | <---------------> | emeditor-mcp.exe | <------------> | EmEditor.exe |
+----------+                   |      (shim)      |                +--------------+
                               +------------------+
```

- EmEditor への MCP 接続は、インターネット経由ではなく、STDIO によるローカルの接続です。
- MCP サーバーと EmEditor は、互いのデジタル署名を検証します。
- Windows では、両者を接続する名前付きパイプに EmEditor の整合性レベルが設定されるため、通常の権限で実行されている MCP サーバーは、管理者として実行されている EmEditor に接続できません。EmEditor を管理者として実行している場合は、AI アプリと MCP サーバーも管理者として実行する必要があります。
- Mac では、お使いのユーザー アカウントだけが開くことのできる Unix ソケットを使用し、双方が、相手が同じユーザーとして実行されていることを確認します。通常の権限で実行されている MCP サーバーは、root として実行されている EmEditor に接続できません。
- 各ツールには、読み取り専用か、文書を変更する可能性があるかを示す注釈が付いているため、AI アプリは、読み取りだけを行うツールと、ファイルを変更できるツールを区別できます。
