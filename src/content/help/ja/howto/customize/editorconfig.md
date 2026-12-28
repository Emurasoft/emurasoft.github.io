# プロジェクトの設定を使用するには (EditorConfig)

プロジェクトには、`.editorconfig` という名前のファイルを置くことができます。このファイルでインデントなどの設定を指定すると、プロジェクトに参加する全員が同じ設定を使用できます。EmEditor は、このファイルを自動的に読み込みます。 {{pro}}

たとえば、次のファイルでは、すべてのファイルのインデントを空白 4 つに、Makefile のインデントをタブに設定しています。

```ini
root = true

[*]
indent_style = space
indent_size = 4
charset = utf-8
trim_trailing_whitespace = true

[Makefile]
indent_style = tab
```

1. プロジェクトの最上位のフォルダーに、`.editorconfig` という名前のファイルを作成します。
2. 設定を入力し、ファイルを保存します。
3. プロジェクトのファイルを開きます。

`.editorconfig` ファイルが使用される時は、EmEditor にメッセージが表示されます。このファイルの設定は、構成の設定よりも優先されます。

Mac では、EmEditor がフォルダーを読み取るためのアクセス許可が必要です。\[ファイル\] メニューの \[このフォルダーの .editorconfig を許可\] を選択します。

## この機能をオフにするには

1. \[ツール\] メニューの [\[カスタマイズ\]](../../cmd/tools/common_settings) を選択し、[\[編集\] ページ](../../dlg/customize/edit/index)を開きます。
2. \[.editorconfig を使用する\] のチェックを外し、\[OK\] をクリックします。

## 関連項目

- [EditorConfig](https://editorconfig.org/)
- [インデントを変更するには](../edit/edit_tab)
- [ファイルのエンコードを変更するには](../file/file_encoding)
