# インライン関数

これらの関数は `plugin.h` で定義されています。ほとんどの関数のページに使用例があります。[使用する関数を探す](../tutorial/find_function)では、目的別に関数を紹介しています。

| インライン関数 | 説明 |
| --- | --- |
| [Editor\_ActivateTemp](editor_activatetemp) | 既存の一時テキストをアクティブにします。 |
| [Editor\_AddRef](editor_addref) | プラグインの参照数を1つ増加させます。 |
| [Editor\_AutoFill](editor_autofill) | CSV 文書に対してオートフィル、またはフラッシュ フィルを実行します。 |
| [Editor\_BatchFindInFiles](editor_batchfindinfiles) | 指定するパスの複数のファイルから複数の文字列を検索します。 |
| [Editor\_BatchReplaceInFiles](editor_batchreplaceinfiles) | 指定するパスの複数のファイルに含まれる複数の文字列を置換します。 |
| [Editor\_BatchFindReplace](editor_batchfindreplace) | 複数の文字列を検索または置換します。 |
| [Editor\_CloseTemp](editor_closetemp) | 一時テキストを閉じます。 |
| [Editor\_Compare](editor_compare) | 2個の文書を比較します。 |
| [Editor\_Convert](editor_convert) | 文字変換を行います |
| [Editor\_ConvertCsv](editor_convertcsv) | 現在の文書のCSV形式を変換します。 |
| [Editor\_CustomBarOpen](editor_custombaropen) | カスタム バーを開きます。 |
| [Editor\_CustomBarClose](editor_custombarclose) | カスタム バーを閉じます。 |
| [Editor\_DevToView](editor_devtoview) | デバイス座標 (クライアント座標) を表示座標に変換します |
| [Editor\_DocGetConfigA](editor_docgetconfiga) | 指定する文書に選択されている構成の名前をANSI文字列で取得します |
| [Editor\_DocGetConfigW](editor_docgetconfigw) | 指定する文書に選択されている構成の名前をUnicode文字列で取得します |
| [Editor\_DocGetLines](editor_docgetlines) | 指定する文書の全体の行数を取得します。 |
| [Editor\_DocGetModified](editor_docgetmodified) | 指定する文書が更新されているかどうかのフラグを取得します |
| [Editor\_DocInfo](editor_docinfo) | 実行中の EmEditor または指定するドキュメントに関する情報の取得または設定を行います。 |
| [Editor\_DocInfoEx](editor_docinfoex) | 実行中の EmEditor または指定するドキュメントに関する情報の取得または設定を行います。 |
| [Editor\_DocSaveFileA](editor_docsavefilea) | 指定する文書を指定するファイルに保存します（ANSI) |
| [Editor\_DocSaveFileW](editor_docsavefilew) | 指定する文書を指定するファイルに保存します(Unicode) |
| [Editor\_DocSetConfigA](editor_docsetconfiga) | 指定する文書の構成を、ANSI文字列で指定する名前の構成に変更します |
| [Editor\_DocSetConfigW](editor_docsetconfigw) | 指定する文書の構成を、Unicode文字列で指定する名前の構成に変更します |
| [Editor\_DoIdle](editor_doidle) | ツール バー、タイトル、タブなどの表示更新を行います。 |
| [Editor\_EditColumn](editor_editcolumn) | 現在の CSV 文書の指定された列を移動、コピー、削除、または結合します。 |
| [Editor\_EditTemp](editor_edittemp) | 新規文書として一時テキストを開きます。 |
| [Editor\_EnumConfig](editor_enumconfig) | 利用可能な構成の一覧を取得します。 |
| [Editor\_EnumHighlight](editor_enumhighlight) | 強調文字列の一覧を取得します。 |
| [Editor\_EmptyUndoBuffer](editor_emptyundobuffer) | 元に戻す、やり直しのバッファーを空にします |
| [Editor\_ExecCommand](editor_execcommand) | 指定するコマンドを実行します |
| [Editor\_ExecPlugin](editor_execplugin) | 指定するプラグインを実行します |
| [Editor\_ExtractFrequent](editor_extractfrequent) | 頻出文字列を抽出して新規文書を作成します。 |
| [Editor\_Filter](editor_filter) | 指定する文字列と設定で文書にフィルターをかけます。 |
| [Editor\_FindA](editor_finda) | ANSI文字列を検索します |
| [Editor\_FindInFiles](editor_findinfiles) | 指定するパスの複数のファイルから文字列を検索します。 |
| [Editor\_FindInFilesA](editor_findinfilesa) | 指定するパスの複数のファイルから ANSI 文字列を検索します。 |
| [Editor\_FindInFilesW](editor_findinfilesw) | 指定するパスの複数のファイルから Unicode 文字列を検索します。 |
| [Editor\_FindRegex](editor_findregex) | 指定した文字列から、正規表現に一致する部分を検索します。 |
| [Editor\_FindReplace](editor_findreplace) | 文字列を検索または置換します。 |
| [Editor\_FindW](editor_findw) | Unicode文字列を検索します |
| [Editor\_Free](editor_free) | 指定するプラグインを解放します |
| [Editor\_GetAccelArray](editor_getaccelarray) | ショートカット キーの配列を取得します。 |
| [Editor\_GetActiveString](editor_getactivestring) | アクティブな文字列を取得します。 |
| [Editor\_GetAnchorPos](editor_getanchorpos) | 選択範囲の起点を取得します |
| [Editor\_GetAttr](editor_getattr) | 指定した位置の構成と属性を取得します。 |
| [Editor\_GetCaretPos](editor_getcaretpos) | カーソル位置を取得します |
| [Editor\_GetCell](editor_getcell) | 指定するセルのUnicodeテキストを取得します |
| [Editor\_GetClip](editor_getclip) | クリップボード履歴の指定した位置にあるテキストを取得します。 |
| [Editor\_GetClipPos](editor_getclippos) | クリップボード履歴にある現在の位置を取得します。 |
| [Editor\_GetCmdID](editor_getcmdid) | プラグインのコマンドIDを取得します。 |
| [Editor\_GetColor](editor_getcolor) | 指定する部分の文字色、背景色、スタイルを取得します。 |
| [Editor\_GetColumn](editor_getcolumn) | 指定する列の文字列を取得します。 |
| [Editor\_GetConfigA](editor_getconfiga) | 選択されている構成の名前をANSI文字列で取得します。 |
| [Editor\_GetConfigW](editor_getconfigw) | 選択されている構成の名前をUnicode文字列で取得します |
| [Editor\_GetDroppedFile](editor_getdroppedfile) | 最近ドロップされたファイルを取得します。 |
| [Editor\_GetFilter](editor_getfilter) | 現在の文書にかけられているフィルターの文字列と設定を取得します。 |
| [Editor\_GetLineA](editor_getlinea) | 指定する行のANSIテキストを取得します |
| [Editor\_GetLines](editor_getlines) | 現在の文書の全体の行数を取得します |
| [Editor\_GetLineW](editor_getlinew) | 指定する行のUnicodeテキストを取得します |
| [Editor\_GetMargin](editor_getmargin) | 折り返し桁数を返します |
| [Editor\_GetModified](editor_getmodified) | 文書が更新されているかどうかのフラグを取得します |
| [Editor\_GetMultiSel](editor_getmultisel) | 複数選択が利用可能な場合、指定する選択の情報を取得します。 |
| [Editor\_GetOutlineLevel](editor_getoutlinelevel) | 指定する論理行のアウトラインのレベルを取得します。 |
| [Editor\_GetOutputString](editor_getoutputstring) | アウトプット バーにあるテキストを取得します。 |
| [Editor\_GetPageSize](editor_getpagesize) | 1ページのサイズを取得します |
| [Editor\_GetRef](editor_getref) | 指定するプラグインの参照数を返します。 |
| [Editor\_GetRedraw](editor_getredraw) | ウィンドウの再描画を行うかどうかのフラグを取得します。 |
| [Editor\_GetScrollPos](editor_getscrollpos) | スクロールバーの位置を取得します |
| [Editor\_GetSelEnd](editor_getselend) | 選択テキストの終了位置を取得します |
| [Editor\_GetSelLength](editor_getsellength) | 選択テキストの長さを取得します。 |
| [Editor\_GetSelStart](editor_getselstart) | 選択テキストの開始位置を取得します |
| [Editor\_GetSelTextA](editor_getseltexta) | 選択されているANSIテキストを取得します |
| [Editor\_GetSelTextW](editor_getseltextw) | 選択されているUnicodeテキストを取得します |
| [Editor\_GetSelType](editor_getseltype) | 選択状態の種類を取得します |
| [Editor\_GetSelTypeEx](editor_getseltypeex) | 選択状態の種類を取得します |
| [Editor\_GetStatusA](editor_getstatusa) | ステータス バーに表示されている文字列をANSIで取得します。 |
| [Editor\_GetStatusW](editor_getstatusw) | ステータス バーに表示されている文字列をUnicodeで取得します。 |
| [Editor\_GetTextW](editor_gettextw) | 文書のテキストを取得します。 |
| [Editor\_GetUnicodeName](editor_getunicodename) | 指定された文字または文字列のUnicode名を取得します。 |
| [Editor\_GetWord](editor_getword) | カーソル位置の単語を返します。 |
| [Editor\_GetVersion](editor_getversion) | バージョン番号を返します。 |
| [Editor\_GetVersionEx](editor_getversion) | バージョン番号と製品タイプを返します。 |
| [Editor\_Help](editor_help) | 指定するヘルプのページを表示します。 |
| [Editor\_Info](editor_info) | 実行中の EmEditor または現在アクティブなドキュメントに関する情報の取得または設定を行います。 |
| [Editor\_InsertA](editor_inserta) | カーソル位置にANSI文字列を挿入します |
| [Editor\_InsertClip](editor_insertclip) | クリップボード履歴の指定した位置にテキストを挿入します。 |
| [Editor\_InsertFileA](editor_insertfilea) | 指定するファイルの中身をカーソル位置に挿入します(ANSI) |
| [Editor\_InsertFileW](editor_insertfilew) | 指定するファイルの中身をカーソル位置に挿入します(Unicode) |
| [Editor\_InsertStringA](editor_insertstringa) | カーソル位置にANSI文字列を挿入または上書きします |
| [Editor\_InsertStringW](editor_insertstringw) | カーソル位置にUnicode文字列を挿入または上書きします |
| [Editor\_InsertW](editor_insertw) | カーソル位置にUnicode文字列を挿入します |
| [Editor\_IsCharHalfOrFull](editor_ischarhalforfull) | 指定する文字が半角か全角かを調べます |
| [Editor\_Join](editor_join) | SQL においての JOIN 操作と同様な方法を使って、2個の CSV 文書を結合して新規文書を作成します。 |
| [Editor\_KeyboardProp](editor_keyboardprop) | 指定したコマンド ID と構成のキーボード プロパティを表示します。 |
| [Editor\_LineFromChar](editor_linefromchar) | 指定したシリアル位置の行番号を返します |
| [Editor\_LineIndex](editor_lineindex) | 指定した行番号のシリアル位置を返します |
| [Editor\_LoadConfigA](editor_loadconfiga) | ANSI文字列で指定する構成を読み直します |
| [Editor\_LoadConfigW](editor_loadconfigw) | Unicode文字列で指定する構成を読み直します |
| [Editor\_LoadFileA](editor_loadfilea) | 文書を指定するファイルから読みこんで表示します（ANSI) |
| [Editor\_LoadFileW](editor_loadfilew) | 文書を指定するファイルから読みこんで表示します(Unicode) |
| [Editor\_LogicalToSerial](editor_logicaltoserial) | 論理座標をシリアル位置に変換します |
| [Editor\_LogicalToView](editor_logicaltoview) | 論理座標を表示座標に変換します |
| [Editor\_ManageDuplicates](editor_manageduplicates) | 重複行を削除またはブックマークします。 |
| [Editor\_MatchRegex](editor_matchregex) | 文字列が指定した正規表現に一致するかどうかを調べます。 |
| [Editor\_Numbering](editor_numbering) | カーソル位置または箱型選択に番号を挿入します。 |
| [Editor\_OutputDir](editor_outputdir) | アウトプット バーにカレント ディレクトリを設定します。 |
| [Editor\_OutputProcess](editor_outputprocess) | プログラムを実行し、その出力をアウトプット バーにリダイレクトします。 |
| [Editor\_OutputString](editor_outputstring) | アウトプット バーに文字列を追加します。 |
| [Editor\_OverwriteA](editor_overwritea) | カーソル位置にANSI文字列を上書きします |
| [Editor\_OverwriteW](editor_overwritew) | カーソル位置にUnicode文字列を上書きします |
| [Editor\_PivotTable](editor_pivottable) | CSV 文書のピボット テーブルを作成します。 |
| [Editor\_QueryStatus](editor_querystatus) | 指定するコマンドIDが実行可能か、またはチェックされた状態かを調べます。 |
| [Editor\_QueryString](editor_querystring) | 指定するコマンドに関連する文字列を取得します。 |
| [Editor\_QueryStringEx](editor_querystringex) | 指定するコマンドに関連する文字列を取得します。このインライン関数は MAX\_PATH 文字を超える長いファイル パスをサポートしています。 |
| [Editor\_RearrangeColumns](editor_rearrangecolumns) | CSV 列を再配置します。 |
| [Editor\_Redraw](editor_redraw) | ウィンドウの再描画を行うかどうかを指定します |
| [Editor\_RemoveClip](editor_removeclip) | クリップボード履歴にある特定の位置のテキストを消去します。 |
| [Editor\_RegQueryValue](editor_regqueryvalue) | EmEditor の設定に応じて、レジストリまたは INI ファイルから、指定する値を取得します。 |
| [Editor\_RegSetValue](editor_regsetvalue) | EmEditor の設定に応じて、レジストリまたは INI ファイルに、値を設定します。 |
| [Editor\_Release](editor_release) | プラグインの参照数を1つ減少させます |
| [Editor\_ReplaceA](editor_replacea) | ANSI文字列を置換します |
| [Editor\_ReplaceInFiles](editor_replaceinfiles) | 指定するパスの複数のファイル内の文字列を置換します。 |
| [Editor\_ReplaceInFilesA](editor_replaceinfilesa) | 指定するパスの複数のファイル内の ANSI 文字列を置換します。 |
| [Editor\_ReplaceInFilesW](editor_replaceinfilesw) | 指定するパスの複数のファイル内の Unicode 文字列を置換します。 |
| [Editor\_ReplaceW](editor_replacew) | Unicode文字列を置換します |
| [Editor\_RotateClip](editor_rotateclip) | クリップボード履歴にある現在の位置を回転します。 |
| [Editor\_RunMacro](editor_runmacro) | マクロを起動します。 |
| [Editor\_SaveFileA](editor_savefilea) | 現在アクティブな文書を指定するファイルに保存します（ANSI) |
| [Editor\_SaveFileW](editor_savefilew) | 現在アクティブな文書を指定するファイルに保存します(Unicode) |
| [Editor\_SaveTemp](editor_savetemp) | 一時テキストを保存します。 |
| [Editor\_SerialToLogical](editor_serialtological) | シリアル位置を論理座標に変換します |
| [Editor\_SetAnchorPos](editor_setanchorpos) | 選択範囲の起点を設定します |
| [Editor\_SetCaretPos](editor_setcaretpos) | カーソル位置を移動します |
| [Editor\_SetCaretPosEx](editor_setcaretposex) | カーソル位置を移動し、選択範囲を伸縮することもできます。 |
| [Editor\_SetCell](editor_setcell) | 指定するセルに文字列を設定します。 |
| [Editor\_SetClipPos](editor_setclippos) | クリップボード履歴にある現在の位置を設定します。 |
| [Editor\_SetColumn](editor_setcolumn) | 指定する列に文字列を設定または挿入します。 |
| [Editor\_SetConfigA](editor_setconfiga) | ANSI文字列で指定する名前の構成に変更します。 |
| [Editor\_SetConfigW](editor_setconfigw) | Unicode文字列で指定する名前の構成に変更します。 |
| [Editor\_SetModified](editor_setmodified) | 文書が更新されているかどうかのフラグを設定します。 |
| [Editor\_SetMultiSel](editor_setmultisel) | 複数選択が利用可能な場合、指定する選択の情報を設定します。 |
| [Editor\_SetOutlineArray](editor_setoutlinearray) | 指定する複数行のアウトラインのレベルを設定します。 |
| [Editor\_SetOutlineLevel](editor_setoutlinelevel) | 指定する論理行のアウトラインのレベルを設定します。 |
| [Editor\_SetScrollPos](editor_setscrollpos) | スクロールバーの位置を設定します。 |
| [Editor\_SetScrollPosEx](editor_setscrollposex) | スクロールバーの位置を設定します。 |
| [Editor\_SetSelLength](editor_setsellength) | 選択テキストの長さを設定します。 |
| [Editor\_SetSelType](editor_setseltype) | 選択状態の種類を設定します。 |
| [Editor\_SetSelTypeEx](editor_setseltypeex) | 選択状態の種類を設定します。 |
| [Editor\_SetSelView](editor_setselview) | 選択テキストの開始位置と終了位置を設定します。 |
| [Editor\_SetStatusA](editor_setstatusa) | ステータスメッセージにANSI文字列を設定します。 |
| [Editor\_SetStatusW](editor_setstatusw) | ステータスメッセージにUnicode文字列を設定します。 |
| [Editor\_ShowOutline](editor_showoutline) | アウトラインを表示または非表示に設定します。 |
| [Editor\_ShowTip](editor_showtip) | ツール チップの表示/非表示を切り替えます。 |
| [Editor\_Sort](editor_sort) | 文書を並べ替えます。 |
| [Editor\_SplitColumn](editor_splitcolumn) | 現在の CSV 文書の指定された列を分割します。 |
| [Editor\_ToolbarClose](editor_toolbarclose) | カスタム ツール バーを閉じます。 |
| [Editor\_ToolbarOpen](editor_toolbaropen) | カスタム ツール バーを開きます。 |
| [Editor\_ToolbarShow](editor_toolbarshow) | カスタム ツール バーの表示/非表示を切り替えます。 |
| [Editor\_Unpivot](editor_unpivot) | CSV データを平坦化して、列を行に変換します。 |
| [Editor\_UpdateToolbar](editor_updatetoolbar) | 指定するコマンドIDのツールバーの状態を更新します。 |
| [Editor\_ViewToDev](editor_viewtodev) | 表示座標をデバイス座標 (クライアント座標) に変換します。 |
| [Editor\_ViewToLogical](editor_viewtological) | 表示座標を論理座標に変換します。 |

```{toctree}
:maxdepth: 1
:hidden:
editor_activatetemp
editor_addref
editor_autofill
editor_batchfindinfiles
editor_batchfindreplace
editor_batchreplaceinfiles
editor_closetemp
editor_compare
editor_convert
editor_convertcsv
editor_custombarclose
editor_custombaropen
editor_devtoview
editor_docgetconfiga
editor_docgetconfigw
editor_docgetlines
editor_docgetmodified
editor_docinfo
editor_docinfoex
editor_docsavefilea
editor_docsavefilew
editor_docsetconfiga
editor_docsetconfigw
editor_doidle
editor_editcolumn
editor_edittemp
editor_emptyundobuffer
editor_enumconfig
editor_enumhighlight
editor_execcommand
editor_execplugin
editor_extractfrequent
editor_filter
editor_finda
editor_findinfiles
editor_findinfilesa
editor_findinfilesw
editor_findregex
editor_findreplace
editor_findw
editor_free
editor_getaccelarray
editor_getactivestring
editor_getanchorpos
editor_getattr
editor_getcaretpos
editor_getcell
editor_getclip
editor_getclippos
editor_getcmdid
editor_getcolor
editor_getcolumn
editor_getconfiga
editor_getconfigw
editor_getdroppedfile
editor_getfilter
editor_getlinea
editor_getlines
editor_getlinew
editor_getmargin
editor_getmodified
editor_getmultisel
editor_getoutlinelevel
editor_getoutputstring
editor_getpagesize
editor_getredraw
editor_getref
editor_getscrollpos
editor_getselend
editor_getsellength
editor_getselstart
editor_getseltexta
editor_getseltextw
editor_getseltype
editor_getseltypeex
editor_getstatusa
editor_getstatusw
editor_gettextw
editor_getunicodename
editor_getversion
editor_getword
editor_help
editor_info
editor_inserta
editor_insertclip
editor_insertfilea
editor_insertfilew
editor_insertstringa
editor_insertstringw
editor_insertw
editor_ischarhalforfull
editor_join
editor_keyboardprop
editor_linefromchar
editor_lineindex
editor_loadconfiga
editor_loadconfigw
editor_loadfilea
editor_loadfilew
editor_logicaltoserial
editor_logicaltoview
editor_manageduplicates
editor_matchregex
editor_numbering
editor_outputdir
editor_outputprocess
editor_outputstring
editor_overwritea
editor_overwritew
editor_pivottable
editor_querystatus
editor_querystring
editor_querystringex
editor_rearrangecolumns
editor_redraw
editor_regqueryvalue
editor_regsetvalue
editor_release
editor_removeclip
editor_replacea
editor_replaceinfiles
editor_replaceinfilesa
editor_replaceinfilesw
editor_replacew
editor_rotateclip
editor_runmacro
editor_savefilea
editor_savefilew
editor_savetemp
editor_serialtological
editor_setanchorpos
editor_setcaretpos
editor_setcaretposex
editor_setcell
editor_setclippos
editor_setcolumn
editor_setconfiga
editor_setconfigw
editor_setmodified
editor_setmultisel
editor_setoutlinearray
editor_setoutlinelevel
editor_setscrollpos
editor_setscrollposex
editor_setsellength
editor_setseltype
editor_setseltypeex
editor_setselview
editor_setstatusa
editor_setstatusw
editor_showoutline
editor_showtip
editor_sort
editor_splitcolumn
editor_toolbarclose
editor_toolbaropen
editor_toolbarshow
editor_unpivot
editor_updatetoolbar
editor_viewtodev
editor_viewtological
```
