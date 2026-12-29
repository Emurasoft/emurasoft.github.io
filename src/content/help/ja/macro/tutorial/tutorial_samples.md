# EmEditor に付属のマクロ (チュートリアル) {{win}}

EmEditor for Windows には、いくつかのマクロが付属しています。これらのマクロは、EmEditor がインストールされているフォルダーの `Macros` フォルダーにあります。そのまま使用できるほか、実際のマクロの書き方を知るための参考にもなります。

| マクロ | 機能 |
| --- | --- |
| `Sum.jsee` | 選択範囲内の数値の合計を表示します。\[OK\] をクリックすると、合計がコピーされます。 |
| `ValidateXml.jsee` | 文書が正しい XML かどうかを調べ、エラーがあればアウトプット バーに表示します。 |
| `AutoCopy.jsee` | [\[自動コピー\]](../../cmd/edit/auto_copy) のオンとオフを切り替えます。 |
| `IPTip.jsee` | IP アドレスの国を表示します。データベースをダウンロードする必要があります。ダウンロード元のアドレスと保存先のフォルダーは、マクロの最初の数行に書かれています。 |
| `WrapTags.jsee` | [\[スニペット\] プラグイン](../../howto/plugin/plugin_snippets)を使用して、選択した文字列を HTML または XML のタグで囲みます。 |
| `SymbolList.jsee`、`GoToDefinition.jsee`、`ParameterInfo.jsee`、`PopBrowseContext.jsee` | [\[プロジェクト\] プラグイン](../../howto/plugin/plugin_projects)を使用して、プロジェクト内の関数を調べます。 |
| `AI.jsee` | 選択した文字列について OpenAI に質問します。API キーが必要です。EmEditor の [\[AI\] コマンド](../../cmd/ai/index)の方が簡単に使用できます。 |

## マイ マクロに追加するには

1. \[マクロ\] メニューの [\[カスタマイズ\]](../../cmd/macros/customize_macro) を選択し、[\[マイ マクロ\] ページ](../../dlg/macro_customize/my_macros/index)を開きます。
2. \[追加\] をクリックし、マクロを選択します。

## マクロを変更するには

このフォルダーのファイルは、変更しないでください。EmEditor を更新すると、新しいファイルに置き換えられるためです。マクロを、ドキュメント フォルダーの `My Macros` など、自分のフォルダーにコピーし、コピーしたファイルを変更してください。

## 関連項目

- [便利な短いマクロ (チュートリアル)](tutorial_recipes)
- [マクロ](../../howto/macro/index)
