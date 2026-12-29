# サンプル プラグイン

エムソフトは、いくつかのプラグインのソース コードを GitHub で公開しています。サンプルのライセンスは MIT ライセンスなので、コードを自分のプラグインで使用できます。 {{win}}

## どのサンプルを読むか

| サンプル | プラグインの機能 | 参考になる内容 |
| --- | --- | --- |
| [HelloWorld](https://github.com/Emurasoft/HelloWorld) | 文字列を挿入する | フレームワークを使用した最小のプロジェクト |
| [OpenDocuments](https://github.com/Emurasoft/OpenDocuments) | 開いている文書の一覧をバーに表示する | リスト ビュー、アイコン、ショートカット メニューのあるカスタム バー |
| [Search](https://github.com/Emurasoft/Search) | 文書内の一致する文字列をすべて検索し、一覧をバーに表示する | 正規表現による検索と、イベントに応じた結果の更新 |
| [WordCount](https://github.com/Emurasoft/WordCount) | 文字、単語、行、正規表現に一致する文字列を数える | カスタム バーのリスト ビューと、設定のダイアログ ボックス |
| [CharacterCount](https://github.com/Emurasoft/CharacterCount) | 文字を数える | 設定と、GoogleTest によるテスト |
| [HTMLBar](https://github.com/Emurasoft/HTMLBar) | HTML タグを挿入するツール バーを追加する | ユーザーがカスタマイズできるツール バー |

サンプルの中には、このサイトのチュートリアルより古いものがあります。同じ処理の方法がサンプルとチュートリアルで異なる場合は、チュートリアルの方法を使用してください。

## サンプルをビルドする

1. Visual Studio を、**C++ によるデスクトップ開発** ワークロードと一緒にインストールします。
2. リポジトリをダウンロードし、ソリューション ファイル (`.sln`) を開きます。ライブラリのフォルダーが空の場合は、`git submodule update --init --recursive` を実行します。
3. Visual Studio が古いバージョンのツールを見つけられない場合は、**プロジェクト** メニューの **ソリューションの再ターゲット** を選択します。
4. プラットフォーム **x64** を選択し、ソリューションをビルドします。
5. [\[プラグインの設定\]](../cmd/tools/customize_plug_ins)で DLL ファイルを追加します。

## 自分のプロジェクトを作成する

大きなサンプルから始めないでください。[最初のプラグインを作成する (チュートリアル)](tutorial/first_plugin)のプロジェクトを作成し、必要な部分だけをサンプルからコピーしてください。

プラグインを公開する場合は、[プラグインをほかの人と共有する (チュートリアル)](tutorial/share)を参照してください。

## 関連項目

- [プラグインのチュートリアル](tutorial/index)
- [EmEditor 用プラグインの作成方法 (英語)](https://github.com/Emurasoft/tutorial)
- [プラグイン ライブラリ ファイル](https://github.com/Emurasoft/emeditor-plugin-library)
- [プラグインに関するよくある質問](faq)
- [短くて便利なプラグインの例 (チュートリアル)](tutorial/recipes)
