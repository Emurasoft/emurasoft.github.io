# 使用する関数を探す

次の表は、プラグイン リファレンスの関数を目的別に示しています。 {{win}}

## 文字列

| 目的 | 関数 |
| --- | --- |
| カーソル位置に文字列を挿入する | [`Editor_InsertW`](../macro/editor_insertw)、[`Editor_InsertStringW`](../macro/editor_insertstringw) |
| 選択した文字列を取得する | [`Editor_GetSelTextW`](../macro/editor_getseltextw) |
| 文書全体の文字列を取得する | [`Editor_GetTextW`](../macro/editor_gettextw) |
| 1 行を取得する | [`Editor_GetLineW`](../macro/editor_getlinew) |
| カーソル位置の単語を取得する | [`Editor_GetWord`](../macro/editor_getword) |
| 行数を調べる | [`Editor_GetLines`](../macro/editor_getlines) |
| 大文字/小文字などの文字を変換する | [`Editor_Convert`](../macro/editor_convert) |
| 番号を挿入する | [`Editor_Numbering`](../macro/editor_numbering) |
| 行を並べ替える | [`Editor_Sort`](../macro/editor_sort) |
| 重複行を削除する、ブックマークする | [`Editor_ManageDuplicates`](../macro/editor_manageduplicates) |
| クリップボード履歴の文字列を取得する、追加する | [`Editor_GetClip`](../macro/editor_getclip)、[`Editor_InsertClip`](../macro/editor_insertclip) |

## カーソルと選択範囲

| 目的 | 関数 |
| --- | --- |
| カーソルの位置を調べる、移動する | [`Editor_GetCaretPos`](../macro/editor_getcaretpos)、[`Editor_SetCaretPosEx`](../macro/editor_setcaretposex) |
| 選択範囲の開始位置と終了位置を調べる | [`Editor_GetSelStart`](../macro/editor_getselstart)、[`Editor_GetSelEnd`](../macro/editor_getselend) |
| 文字列の一部を選択する | [`Editor_SetSelView`](../macro/editor_setselview)、[`Editor_SetSelLength`](../macro/editor_setsellength) |
| 複数の選択範囲を取得する | [`Editor_GetMultiSel`](../macro/editor_getmultisel) |
| スクロールする | [`Editor_SetScrollPosEx`](../macro/editor_setscrollposex) |
| 位置を変換する | [`Editor_LogicalToView`](../macro/editor_logicaltoview)、[`Editor_LogicalToSerial`](../macro/editor_logicaltoserial) |

## 検索

| 目的 | 関数 |
| --- | --- |
| 次の一致する文字列を検索する | [`Editor_FindW`](../macro/editor_findw) |
| 置換する、一致する文字列を数える | [`Editor_FindReplace`](../macro/editor_findreplace) |
| 複数の文字列を一度に置換する | [`Editor_BatchFindReplace`](../macro/editor_batchfindreplace) |
| ファイルから検索する、置換する | [`Editor_FindInFiles`](../macro/editor_findinfiles)、[`Editor_ReplaceInFiles`](../macro/editor_replaceinfiles) |
| 文字列が正規表現に一致するかを調べる | [`Editor_MatchRegex`](../macro/editor_matchregex)、[`Editor_FindRegex`](../macro/editor_findregex) |
| 一部の行だけを表示する | [`Editor_Filter`](../macro/editor_filter) |

## CSV

| 目的 | 関数 |
| --- | --- |
| セルを取得する、変更する | [`Editor_GetCell`](../macro/editor_getcell)、[`Editor_SetCell`](../macro/editor_setcell) |
| 列を取得する、変更する | [`Editor_GetColumn`](../macro/editor_getcolumn)、[`Editor_SetColumn`](../macro/editor_setcolumn) |
| 列を移動する、削除する、結合する | [`Editor_EditColumn`](../macro/editor_editcolumn)、[`Editor_RearrangeColumns`](../macro/editor_rearrangecolumns) |
| 列を分割する | [`Editor_SplitColumn`](../macro/editor_splitcolumn) |
| 2 つの文書を結合する | [`Editor_Join`](../macro/editor_join) |
| ピボット テーブルを作成する | [`Editor_PivotTable`](../macro/editor_pivottable)、[`Editor_Unpivot`](../macro/editor_unpivot) |
| CSV フォーマットを変更する | [`Editor_ConvertCsv`](../macro/editor_convertcsv) |

## 文書と設定

| 目的 | 関数 |
| --- | --- |
| ファイルを開く、保存する | [`Editor_LoadFileW`](../macro/editor_loadfilew)、[`Editor_SaveFileW`](../macro/editor_savefilew) |
| パス、エンコードなどの情報を取得する | [`Editor_Info`](../macro/editor_info)、[`Editor_DocInfoEx`](../macro/editor_docinfoex) |
| 2 つの文書を比較する | [`Editor_Compare`](../macro/editor_compare) |
| 構成を取得する、変更する | [`Editor_GetConfigW`](../macro/editor_getconfigw)、[`Editor_SetConfigW`](../macro/editor_setconfigw) |
| 構成のプロパティを取得する、変更する | [`CCustomizeInfo`](../structure/customize_info) |
| プラグインの設定を保存する | [`Editor_RegSetValue`](../macro/editor_regsetvalue)、または[フレームワーク](../framework/index) |
| ファイルではない文字列を編集する | [`Editor_EditTemp`](../macro/editor_edittemp) |

## ウィンドウとメッセージ

| 目的 | 関数 |
| --- | --- |
| ステータス バーに文字列を表示する | [`Editor_SetStatusW`](../macro/editor_setstatusw) |
| アウトプット バーに文字列を表示する | [`Editor_OutputString`](../macro/editor_outputstring) |
| プログラムを実行し、その出力を表示する | [`Editor_OutputProcess`](../macro/editor_outputprocess) |
| ツール チップを表示する | [`Editor_ShowTip`](../macro/editor_showtip) |
| バーを開く | [`Editor_CustomBarOpen`](../macro/editor_custombaropen) |
| ツール バーを開く | [`Editor_ToolbarOpen`](../macro/editor_toolbaropen) |
| コマンド、マクロ、別のプラグインを実行する | [`Editor_ExecCommand`](../macro/editor_execcommand)、[`Editor_RunMacro`](../macro/editor_runmacro)、[`Editor_ExecPlugin`](../macro/editor_execplugin) |

## 関連項目

- [インライン関数](../macro/index)
- [メッセージ](../message/index)
- [マクロをプラグインに書き換える (チュートリアル)](from_macro)
- [選択範囲を処理する (チュートリアル)](selections)
- [表を並べ替える、フィルターをかける (チュートリアル)](table)
