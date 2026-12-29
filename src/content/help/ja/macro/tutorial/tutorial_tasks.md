# 使用するメソッドを探す (チュートリアル)

次の表は、よく行う処理に、どのメソッドまたはプロパティを使用するかを示しています。

## 文字列の処理

| 目的 | 使用するもの |
| --- | --- |
| 選択した文字列を取得する、置き換える | [`document.selection.Text`](../selection/selection_text) |
| 文書全体の文字列を取得する | [`document.Text`](../document/text) |
| 1 行を取得する | [`document.GetLine`](../document/getline) |
| 行数を調べる | [`document.GetLines`](../document/getlines) |
| カーソル位置に文字列を挿入する | [`document.write`](../document/document_write) または [`document.writeln`](../document/document_writeln) |
| カーソルの位置を調べる | [`GetActivePointX`](../selection/selection_getactivepointx) と [`GetActivePointY`](../selection/selection_getactivepointy) |
| カーソルを移動する、文字列を選択する | [`SetActivePoint`](../selection/selection_setactivepoint) |
| 文字列を検索する、置換する | [`Find`](../selection/selection_find) と [`Replace`](../selection/selection_replace) |
| 多数の単語を一度に検索する、置換する | [`BatchFind`](../selection/batch_find) と [`BatchReplace`](../selection/batch_replace) |
| 文字列が正規表現に一致するかを調べる | [`editor.regex`](../editor/regex) |
| 行を並べ替える、重複行を削除する | [`document.Sort`](../document/sort) と [`document.DeleteDuplicates`](../document/delete_duplicates) |
| 一部の行だけを表示する | [`document.Filter`](../document/filter) または [`document.filters`](../document/filters) |
| 行番号などの番号を付ける | [`document.Numbering`](../document/numbering) |

## CSV

| 目的 | 使用するもの |
| --- | --- |
| 列の数を調べる (CSV モードでない場合は 0) | [`document.GetColumns`](../document/getcolumns) |
| セルを取得する、変更する | [`GetCell`](../document/getcell) と [`SetCell`](../document/setcell) |
| 列を取得する、変更する | [`GetColumn`](../document/getcolumn) と [`SetColumn`](../document/setcolumn) |
| 列を追加する、移動する、削除する | [`InsertColumn`](../document/insertcolumn)、[`MoveColumn`](../document/movecolumn)、[`DeleteColumn`](../document/delete_column) |
| 2 つの CSV 文書を結合する | [`editor.Join`](../editor/join) |
| ピボット テーブルを作成する | [`document.PivotTable`](../document/pivot_table) |

## 文書とファイル

| 目的 | 使用するもの |
| --- | --- |
| ファイルを開く、新しい文書を作成する | [`editor.OpenFile`](../editor/editor_openfile) と [`editor.NewFile`](../editor/editor_newfile) |
| 文書を保存する | [`document.Save`](../document/document_save) |
| 文書の名前またはパスを取得する | [`document.Name`](../document/document_name) と [`document.FullName`](../document/document_fullname) |
| 開いているすべての文書を処理する | [`editor.Documents`](../editor/editor_documents) |
| 2 つの文書を比較する | [`editor.Compare`](../editor/compare) |
| 多数のファイルから文字列を検索する、置換する | [`editor.FindInFiles`](../editor/editor_findinfiles) と [`editor.ReplaceInFiles`](../editor/editor_replaceinfiles) |
| ユーザーにファイルの選択を求める | [`editor.FileDialog`](../editor/filedialog) |

## そのほかの処理

| 目的 | 使用するもの |
| --- | --- |
| メッセージや質問を表示する | [`alert`](../window/window_alert)、[`confirm`](../window/window_confirm)、[`prompt`](../window/window_prompt) |
| 結果をステータス バーに表示する | [`status`](../window/window_status) |
| メニューを表示する | [`CreatePopupMenu`](../window/createpopupmenu) |
| EmEditor の任意のコマンドを実行する | [`editor.ExecuteCommandByID`](../editor/editor_executecommandbyid) |
| ほかのプログラムを実行する | [`shell.Run`](../shell/run) |
| 設定を取得する、変更する | [`document.Config`](../document/config) |

## メソッドが見つからない場合

手動で行う操作を[マクロに記録](tutorial_record)し、記録された行を確認します。コマンドで実行できる処理の場合は、[コマンド リファレンス](../../cmd/index)のそのコマンドのページに ID が記載されています。[EmEditor のコマンドを実行する (チュートリアル)](tutorial_command)を参照してください。
