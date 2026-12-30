# EE\_INFO

実行中の EmEditor または指定するドキュメントに関する情報の取得または設定を行います。このメッセージを直接送るか、 [Editor\_Info](../macro/editor_info)、 [Editor\_DocInfo](../macro/editor_docinfo)、または [Editor\_DocInfoEx](../macro/editor_docinfoex) インライン関数を使うことができます。

```cpp
EE_INFO
wParam = (WPARAM)(int)nCmd;
lParam = (LPARAM)lParam;
```

または

```cpp
EE_INFO
wParam = MAKEWPARAM(nCmd, iDoc+1);
lParam = (LPARAM)lParam;
```

## パラメーター

`nCmd`

取得または設定する情報の種類を指定します。次のうちのいずれかとなります。

| nCmd | 意味 | lParam | 戻り値 |
| --- | --- | --- | --- |
| EI\_GET\_ENCODE | 次に保存する時に使用される文字コードを取得します。 | 使用されません。 | (int)nCP<br> 文字コード |
| EI\_SET\_ENCODE | 次に保存する時に使用される文字コードを設定します。高速ビュー モードでは効果がありません。 | (UINT)nCP<br> CODEPAGE\_ で始まる文字コードを指定します。 | 使用されません。 |
| EI\_GET\_SIGNATURE | 次に保存する時にUnicode, UTF-8の署名を付けるかどうかを取得します。 | 使用されません。 | (BOOL)bSignature<br> TRUE なら署名を付けます。 |
| EI\_SET\_SIGNATURE | 次に保存する時にUnicode, UTF-8の署名を付けるかどうかを設定します。 | (BOOL)bSignature<br> TRUEなら署名を付けます。 | 使用されません。 |
| EI\_GET\_FONT\_CHARSET | フォントの文字セットを取得します。 | 使用されません。 | (int)nCharset<br> 文字セットを返します。 |
| EI\_SET\_FONT\_CHARSET | フォントの文字セットを設定します。 | (int)nCharset<br> CHARSET\_ で始まる文字セットを指定します。 | 使用されません。 |
| EI\_GET\_FONT\_CP | 表示されているフォントのコードページを取得します。 | 使用されません。 | (UINT)nCP<br> コードページ。 |
| EI\_GET\_INPUT\_CP | 入力言語に対応するコードページを取得します。 | 使用されません。 | (UINT)nCP<br> コードページ。 |
| EI\_GET\_SHOW\_TAG | タグを下線表示するかどうかを取得します。 | 使用されません。 | (BOOL)bShowTag<br> TRUEならタグを下線表示します。 |
| EI\_SET\_SHOW\_TAG | タグを下線表示するかどうかを設定します。 | (BOOL)bShowTag<br> TRUEならタグを下線表示します。 | 使用されません。 |
| EI\_GET\_FILE\_NAMEA | 開いているファイル名をANSI文字列で取得します。 | (LPSTR)szFileName<br> ファイル名を取得するバッファーへのポインターを指定します。バッファーには、NULL文字を含めてMAX\_PATHバイトを確保しておく必要があります。 | 使用されません。 |
| EI\_GET\_FILE\_NAME\_EX | 開いているファイル名をUnicode文字列で取得します。Version 20.6 以上で利用できます。 | (STRING\_BUF\*)pStringBuf<br> ファイル名を取得するための [STRING\_BUF 構造体](../structure/string_buf) へのポインターを指定します。 | 使用されません。 |
| EI\_GET\_FILE\_NAMEW | 開いているファイル名をUnicode文字列で取得します。パスが MAX\_PATH 文字以上の場合は、空の文字列になります。長いパスには EI\_GET\_FILE\_NAME\_EX を使ってください。 | (LPWSTR)szFileName<br> ファイル名を取得するバッファーへのポインターを指定します。バッファーには、NULL文字を含めてMAX\_PATH文字分を確保しておく必要があります。 | 使用されません。 |
| EI\_SET\_FILE\_NAMEW | 文書のファイルの名前を変更します。EmEditor は、保存されていない変更も含めて文書を新しい名前で保存し、古いファイルを削除します。文書が無題の場合、ファイルを保存しないで文書の名前だけを変更します。Version 21.6 以上で利用できます。 | (LPCWSTR)pszName<br>新しいファイルの完全パスを指定します。 | (HRESULT)hr<br>失敗すると負の値を返します。 |
| EI\_IS\_PROPORTIONAL\_FONT | 表示フォントがプロポーショナル フォントかどうかを取得します。 | 使用されません。 | (BOOL)bProportionalFont<br> プロポーショナル フォントなら TRUE を、固定幅なら FALSE を返します。 |
| EI\_GET\_NEXT\_BOOKMARK | 次のブックマーク位置を取得します。 | (INT\_PTR)yLine<br> 論理行を 0 を基底として指定します。検索は、この行の次の行から始まります。-1 を指定すると、文書の先頭から検索を始めます。 | (INT\_PTR)yLine<br> 検索したブックマークの論理行を返します。見つからない場合は -1 を返します。 |
| EI\_GET\_HILITE\_FIND | 検索文字列を強調表示するかどうかを取得します。 | 使用されません。 | (BOOL)bShowFindHilite |
| EI\_SET\_HILITE\_FIND | 検索文字列を強調表示するかどうかを設定します。高速ビュー モードでは、TRUE を指定しても何も起こりません。 | (BOOL)bShowFindHilite | 使用されません。 |
| EI\_GET\_APP\_VERSIONA | バージョン名をANSI文字列で取得します。 | (LPSTR)szVersionName<br> バージョン名を取得するバッファーへのポインターを指定します。バッファーには、NULL文字を含めてMAX\_PATHバイトを確保しておく必要があります。 | 使用されません。 |
| EI\_GET\_APP\_VERSIONW | バージョン名をUnicode文字列で取得します。 | (LPWSTR)szVersionName<br> バージョン名を取得するバッファーへのポインターを指定します。バッファーには、NULL文字を含めてMAX\_PATH文字分を確保しておく必要があります。 | 使用されません。 |
| EI\_GET\_READ\_ONLY | 書き換え禁止状態かどうかを取得します。 | 使用されません。 | (BOOL)bReadOnly |
| EI\_IS\_WINDOW\_COMBINED | ウィンドウが結合された状態かどうかを取得します。 | 使用されません。 | (BOOL)bCombined |
| EI\_WINDOW\_COMBINE | ウィンドウの結合状態を設定します。 | (BOOL)bCombined<br> TRUEなら結合します。FALSEなら結合を解除します。 | 使用されません。 |
| EI\_IS\_UNDO\_COMBINED | TRUE だと挿入文字列を一度に元に戻します。FALSE だと文字単位で元に戻します。 | 使用されません。 | (BOOL)bCombined |
| EI\_GET\_DOC\_COUNT | 現在のフレーム ウィンドウに開かれているドキュメントの数を返します。 (EmEditor Professional 5.00 以上のみ) | (int)nFlag<br> FLAG\_TAB\_INDEX (0) を指定するとタブを数え、FLAG\_REAL\_DOC\_INDEX (1) を指定すると分割ウィンドウ内の個々の文書を数えます。 | (int)nCount<br> ドキュメントの数を返します。nFlag が正しくない場合は 0 を返します。 |
| EI\_INDEX\_TO\_DOC | ドキュメントのインデックスからハンドルに変換します。 (EmEditor Professional 5.00 以上のみ) | ドキュメントの 0 を基底とするインデックスを指定します。 | (HEEDOC)hDoc<br> ドキュメントへのハンドルを返します。該当するドキュメントがない場合は NULL を返します。タブの分割ウィンドウに 2 つのドキュメントがある場合は、もう一方がアクティブでも、最初のドキュメントを返します。 |
| EI\_DOC\_TO\_INDEX | ドキュメントのハンドルからインデックスに変換します。 | ドキュメントへのハンドルを指定します。 | (int)nIndex<br> ドキュメントの 0 を基底とするインデックスを返します。ドキュメントがこのフレーム ウィンドウにない場合は -1 を返します。 |
| EI\_ZORDER\_TO\_DOC | ドキュメントの Z オーダーからハンドルに変換します。 | ドキュメントの 0 を基底とするZオーダーを指定します。 | (HEEDOC)hDoc<br> ドキュメントへのハンドルを返します。該当するドキュメントがない場合は NULL を返します。タブの分割ウィンドウに 2 つのドキュメントがある場合は、もう一方がアクティブでも、最初のドキュメントを返します。 |
| EI\_DOC\_TO\_ZORDER | ドキュメントのハンドルから Z オーダーに変換します。 | ドキュメントへのハンドルを指定します。ドキュメントは、このフレーム ウィンドウで開かれている必要があります。 | (int)nZOrder<br> ドキュメントの 0 を基底とする Z オーダーを返します。 |
| EI\_GET\_ACTIVE\_INDEX | アクティブなドキュメントのインデックスを取得します。 | (int)nFlag<br> FLAG\_TAB\_INDEX (0) を指定するとタブのインデックスを取得し、FLAG\_REAL\_DOC\_INDEX (1) を指定すると分割ウィンドウ内の個々の文書の中でのインデックスを取得します。 | (int)nIndex<br> ドキュメントの 0 を基底とするインデックスを返します。 |
| EI\_SET\_ACTIVE\_INDEX | iDoc で指定するドキュメントをアクティブにします。[Editor\_DocInfo](../macro/editor_docinfo) で使用します。 | 使用されません。 | (BOOL)bSuccess<br> 成功すると TRUE を、失敗すると FALSE を返します。 |
| EI\_GET\_FULL\_TITLEA | ドキュメントの長いタイトルを ANSI 文字列で取得します。ドキュメントが変更されている場合、タイトルにはアスタリスク (\*) が含まれます。 | (LPSTR)szTitle<br> タイトルを取得するバッファーへのポインターを指定します。バッファーには、NULL 文字を含めて MAX\_PATH バイトを確保しておく必要があります。 | 使用されません。 |
| EI\_GET\_FULL\_TITLEW | ドキュメントの長いタイトルを Unicode 文字列で取得します。ドキュメントが変更されている場合、タイトルにはアスタリスク (\*) が含まれます。 | (LPWSTR)szTitle<br> タイトルを取得するバッファーへのポインターを指定します。バッファーには、NULL 文字を含めて MAX\_PATH 文字分を確保しておく必要があります。 | 使用されません。 |
| EI\_GET\_SHORT\_TITLEA | ドキュメントの短いタイトルを ANSI 文字列で取得します。ドキュメントが変更されている場合、タイトルにはアスタリスク (\*) が含まれます。 | (LPSTR)szTitle<br> タイトルを取得するバッファーへのポインターを指定します。バッファーには、NULL 文字を含めて MAX\_PATH バイトを確保しておく必要があります。 | 使用されません。 |
| EI\_GET\_SHORT\_TITLEW | ドキュメントの短いタイトルを Unicode 文字列で取得します。ドキュメントが変更されている場合、タイトルにはアスタリスク (\*) が含まれます。 | (LPWSTR)szTitle<br> タイトルを取得するバッファーへのポインターを指定します。バッファーには、NULL 文字を含めて MAX\_PATH 文字分を確保しておく必要があります。 | 使用されません。 |
| EI\_GET\_SAVE\_AS\_TITLEA | ドキュメントの完全パスを ANSI 文字列で取得します。無題の場合は「無題-1」などの名前を取得します。無題かどうかを調べるには、EI\_GET\_UNTITLED を使用してください。 | (LPSTR)szTitle<br> タイトルを取得するバッファーへのポインターを指定します。バッファーには、NULL 文字を含めて MAX\_PATH バイトを確保しておく必要があります。 | 使用されません。 |
| EI\_GET\_SAVE\_AS\_TITLEW | ドキュメントの完全パスを Unicode 文字列で取得します。無題の場合は「無題-1」などの名前を取得します。無題かどうかを調べるには、EI\_GET\_UNTITLED を使用してください。 | (LPWSTR)szTitle<br> タイトルを取得するバッファーへのポインターを指定します。バッファーには、NULL 文字を含めて MAX\_PATH 文字分を確保しておく必要があります。 | 使用されません。 |
| EI\_MOVE\_ORDER | iDoc で指定するドキュメントのタブを移動します。 | 移動先のタブの位置を 0 を基底とするインデックスで指定します。 | 使用されません。 |
| EI\_CLOSE\_DOC | ドキュメントを閉じます。ドキュメントが変更されている場合、EmEditor は保存するかどうかをユーザーに確認します。タブの分割ウィンドウに 2 つのドキュメントがある場合は、両方が閉じられます。最後のドキュメントの場合は、ウィンドウも閉じられます。 | 使用されません。 | (BOOL)bSuccess<br> 成功すると TRUE を、失敗した場合またはキャンセルされた場合は FALSE を返します。 |
| EI\_SAVE\_DOC | ドキュメントが更新されていて書き換え禁止でない場合に保存します。無題の場合は「名前を付けて保存」ダイアログ ボックスが表示されます。 | 使用されません。 | 使用されません。 |
| EI\_GET\_CURRENT\_FOLDER | アクティブなドキュメントのフォルダーを取得します。ドキュメントが無題の場合は、構成の初期フォルダーを取得します。初期フォルダーがない場合は、空の文字列を取得します。Version 7.00 以上で利用できます。 | (LPWSTR)szDir<br> フォルダー名を取得するバッファーへのポインターを指定します。バッファーには、NULL 文字を含めて MAX\_PATH 文字分を確保しておく必要があります。 | 使用されません。 |
| EI\_IS\_LARGE\_DOC | 文書がディスク ベースで開かれているかどうかを取得します。ディスク ベースでは、メモリの使用量を減らすために、テキストをディスクに置いたままにします。Version 7.00 以上で利用できます。 | 使用されません。 | (BOOL)bLarge<br> ディスク ベースで開かれている場合は TRUE を、そうでなければ FALSE を返します。 |
| EI\_USE\_INI | INI ファイルがレジストリの代わりに使用されているかどうかを取得します。Version 8.00 以上で利用できます。 | 使用されません。 | (BOOL)bIni<br> INI ファイルが使用されている場合は TRUE を、レジストリが使用されている場合は FALSE を返します。 |
| EI\_GET\_LANGUAGE | 現在選択されているユーザー インターフェイス用の言語を取得します。Version 8.00 以上で利用できます。 | (LPWSTR)szFolder<br> 言語フォルダーの完全パスを取得するバッファーへのポインターを指定します。バッファーには、NULL 文字を含めて MAX\_PATH 文字分を確保しておく必要があります。言語 ID のみが必要な場合は、NULL を指定します。 | (UINT)nLangID<br> 現在選択されている言語 ID を返します。 |
| EI\_COMBINE\_HISTORY | FALSE が指定されるまで、以降のすべての変更を「元に戻す」の 1 回分にまとめます。最初の変更の前に TRUE を、最後の変更の後に FALSE を指定してください。Version 9.00 以上で利用できます。 | (BOOL)bCombine<br> 開始する場合は TRUE、終了する場合は FALSE を指定します。 | 使用されません。 |
| EI\_GET\_BAR\_TEXT\_COLOR | カスタム バーの文字色を取得します。Version 9.00 以上で利用できます。 | 使用されません。 | (COLORREF)clrText<br> 文字色の RGB 値。 |
| EI\_GET\_BAR\_BACK\_COLOR | カスタム バーの背景色を取得します。Version 9.00 以上で利用できます。 | 使用されません。 | (COLORREF)clrBack<br> 背景色の RGB 値。 |
| EI\_GET\_RETURN\_TYPE | 指定した行の改行コードを取得します。指定した行が文書の最終行で改行コードを持たない場合、1つ前の行の改行コードを取得します。Version 9.00 以上で利用できます。 | (UINT\_PTR)yLogicalLine<br> 論理行を指定します。 | (int)nReturnType<br> RETURN\_METHOD\_BOTH、RETURN\_METHOD\_CR\_ONLY、RETURN\_METHOD\_LF\_ONLY のいずれかを返します。次の行に続く非常に長い行の場合は 3 を返し、行が存在しない場合は 0 を返します。 |
| EI\_GET\_ACTIVE\_DOC | アクティブなドキュメントへのハンドルを取得します。Version 10.00 以上で利用できます。 | 使用されません。 | (HEEDOC)hDoc<br> アクティブなドキュメントへのハンドルを返します。 |
| EI\_SET\_ACTIVE\_DOC | ドキュメントをアクティブにします。Version 10.00 以上で利用できます。 | (HEEDOC)hDoc<br> アクティブにするドキュメントへのハンドルを指定します。 | (BOOL)bSuccess<br>成功すると TRUE を、失敗すると FALSE を返します。 |
| EI\_GET\_SYNC\_SESSION | ドキュメントが比較または同期スクロールモードの場合、ドキュメントのセッションIDを取得します。Version 10.00 以上で利用できます。 | 使用されません。 | (int)nSessionID<br> ドキュメントが比較または同期スクロールモードの場合、ドキュメントのセッションIDを返します。ドキュメントが通常モードの場合、0 を返します。 |
| EI\_GET\_LOC\_DLL\_INSTANCE | ローカライズされたリソース DLL のインスタンス ハンドルを取得します。Version 10.00 以上で利用できます。 | 使用されません。 | (HINSTANCE)hinstLoc<br>ローカライズされたリソース DLL のインスタンス ハンドルを返します。 |
| EI\_GET\_RES\_DLL\_INSTANCE | リソース DLL のインスタンス ハンドルを取得します。Version 12.00 以上で利用できます。 | 使用されません。 | (HINSTANCE)hinstRes<br>リソース DLL のインスタンス ハンドルを返します。 |
| EI\_GET\_CMD\_LIST\_SIZE | 指定する複数メニュー コマンドで利用可能な項目数を返します。Version 13.00 以上で利用できます。 | 複数メニュー コマンドの最初の項目のコマンド ID を指定します。 | (int)nCount<br>利用可能な項目数を返します。 |
| EI\_GET\_DISCARD\_UNDO | EmEditor が置換、挿入、削除の速度を改善するために元に戻す情報を破棄するかどうかを示すフラグを取得します。Version 14.4 以上で利用できます。 | 使用されません。 | (BOOL)bDiscardUndo<br>フラグを返します。 |
| EI\_SET\_DISCARD\_UNDO | EmEditor が置換、挿入、削除の速度を改善するために元に戻す情報を破棄するかどうかを示すフラグを設定します。Version 14.4 以上で利用できます。 | (BOOL)bDiscardUndo<br>フラグ。 | 使用されません。 |
| EI\_GET\_HEADING\_LINES | ヘディング (非スクロール領域) の行数を取得します。Version 14.6 以上で利用できます。 | 使用されません。 | (int)nHeadingLines |
| EI\_SET\_HEADING\_LINES | ヘディング (非スクロール領域) の行数を設定します。Version 14.6 以上で利用できます。 | (int)nHeadingLines<br> 0 から MAX\_COL\_HEADINGS (8) までの値を指定します。 | 使用されません。 |
| EI\_GET\_NARROWING\_TOP | 部分編集の最上部の行 (0 を基底とする論理行) を取得します。-1 は、部分編集が設定されていないことを意味します。Version 14.6 以上で利用できます。 | 使用されません。 | (int)nNarrowingTop |
| EI\_SET\_NARROWING\_TOP | 部分編集の最上部の行 (0 を基底とする論理行) を設定します。-1 を指定すると、部分編集を解除します。高速ビュー モードでは効果がありません。Version 14.6 以上で利用できます。 | (int)nNarrowingTop | 使用されません。 |
| EI\_GET\_NARROWING\_BOTTOM | 部分編集の最下部を取得します。値は、部分編集の最後の行の次の論理行 (0 を基底とする) です。-1 は、部分編集が設定されていないことを意味します。Version 14.6 以上で利用できます。 | 使用されません。 | (int)nNarrowingBottom |
| EI\_SET\_NARROWING\_BOTTOM | 部分編集の最下部を設定します。値は、部分編集の最後の行の次の論理行 (0 を基底とする) です。-1 を指定すると、部分編集を解除します。高速ビュー モードでは効果がありません。Version 14.6 以上で利用できます。 | (int)nNarrowingBottom | 使用されません。 |
| EI\_SET\_HILITE\_FILTER | 最後に使った検索の情報を使ってフィルターを設定します。アクティブなドキュメントのみ使用できます。 | 使用されません。 | 使用されません。 |
| EI\_GET\_CSV | 現在の CSV モードのインデックスを取得します。CSV モードでない場合は -1 を返します。Version 15.2 以上で利用できます。 | 使用されません。 | (int)iCSV |
| EI\_GET\_PRINT\_PAGES | 現在選択されているプリンター用のページ数を取得します。アクティブなドキュメントのみ使用できます。高速ビュー モードではサポートされていません。Version 15.4 以上で利用できます。 | (BOOL)bSelOnly<br>選択範囲のみを使用してページ数を計算するかどうかを指定します。 | (int)nPages |
| EI\_GET\_COMBINE\_HISTORY | 元に戻す履歴の1つとして、次の変更を前の変更と結合するかどうかを示すフラグを取得します。 | 使用されません。 | (BOOL)bCombine |
| EI\_GET\_CELL\_MODE | CSV セル選択モードかどうかを示すフラグを取得します。Version 15.8 以上で利用できます。 | 使用されません。 | (BOOL)bCellMode |
| EI\_SET\_CELL\_MODE | CSV セル選択モードかどうかを示すフラグを設定します。Version 15.8 以上で利用できます。 | (BOOL)bCellMode | 使用されません。 |
| EI\_GET\_UNTITLED | 文書が無題かどうかを示すフラグを取得します。 | 使用されません。 | (BOOL)bUntitled |
| EI\_GET\_DPI | 現在のモニターの DPI 値を取得します。 | 使用されません。 | (long)nDPI |
| EI\_GET\_FILTER\_VISIBLE\_LINES\_ABOVE | フィルターで一致した行の上に表示する行数を取得します。 | 使用されません。 | (long)nLines |
| EI\_SET\_FILTER\_VISIBLE\_LINES\_ABOVE | フィルターで一致した行の上に表示する行数を設定します。この値は他の文書の既定値にもなり、設定に保存されます。フィルターが再び適用されるまで、画面上の行は変わりません。 | (long)nLines<br> 0 から MAX\_FILTER\_VISIBLE\_LINES\_ABOVE (20) までの値を指定します。 | 使用されません。 |
| EI\_GET\_FILTER\_VISIBLE\_LINES\_BELOW | フィルターで一致した行の下に表示する行数を取得します。 | 使用されません。 | (long)nLines |
| EI\_SET\_FILTER\_VISIBLE\_LINES\_BELOW | フィルターで一致した行の下に表示する行数を設定します。この値は他の文書の既定値にもなり、設定に保存されます。フィルターが再び適用されるまで、画面上の行は変わりません。 | (long)nLines<br> 0 から MAX\_FILTER\_VISIBLE\_LINES\_BELOW (20) までの値を指定します。 | 使用されません。 |
| EI\_GET\_DPI\_OPTIONS | モニターに関するオプションを取得します。現在のところ、DPI\_OPTIONS\_RESIZE\_WHEN\_DPI\_CHANGED のみがサポートされています。DPI\_OPTIONS\_RESIZE\_WHEN\_DPI\_CHANGED が設定されていると、DPI の変更に応じてウィンドウのサイズが変更されます。Version 16.3 以上で利用できます。 | 使用されません。 | (long)nFlags |
| EI\_SET\_DPI\_OPTIONS | モニターに関するオプションを設定します。現在のところ、DPI\_OPTIONS\_RESIZE\_WHEN\_DPI\_CHANGED のみがサポートされています。DPI\_OPTIONS\_RESIZE\_WHEN\_DPI\_CHANGED が設定されていると、DPI の変更に応じてウィンドウのサイズが変更されます。Version 16.3 以上で利用できます。 | (long)nFlags | 使用されません。 |
| EI\_GET\_REGISTERED\_NAME | \[バージョン情報\] ダイアログ ボックスに表示される、ユーザー登録されている名前を取得します。製品が登録されていない場合、空の文字列が取得されます。Version 17.0 以上で利用できます。 | (LPWSTR)szName<br>文字列を取得するバッファーへのポインターを指定します。バッファーには、NULL 文字を含めて MAX\_REG\_NAME 文字分を確保しておく必要があります。 | 使用されません。 |
| EI\_VALIDATE\_CSV | CSV文書の正当性を確認してエラーを出力し、オプションによりセパレーター位置を調節します。高速ビュー モードでは、行は確認されません。Version 17.2 以上で利用できます。 | (int)nFlags<br>次の値の組み合わせを指定します。<br>VALIDATE\_ADJUST\_COLUMNS, VALIDATE\_QUIET, VALIDATE\_ADJUST\_VISIBLE\_ONLY, VALIDATE\_DETECT\_NL, VALIDATE\_QUIET\_IF\_NO\_ERROR, VALIDATE\_ADJUST\_ENLARGE\_ONLY,  VALIDATE\_DETECT\_CSV,  VALIDATE\_ASYNC, VALIDATE\_NO\_STATUS\_MSG | (int)nResults<br>戻り値は、次の値の組み合わせになります。戻り値が 0 の場合エラーが無いことを意味します。<br>CSV\_ADJUSTED, CSV\_NL\_EMBEDDED, CSV\_ABORT, CSV\_INVALID\_QUOTES, CSV\_INCONSISTENT\_COLUMNS, CSV\_NOT\_CSV, CSV\_ASYNC\_SUCCESS,  CSV\_ASYNC\_RUNNING |
| EI\_GET\_CLIENT\_RECT\_NO\_BARS | スクロール バーまたはミニマップに占有された領域を除くエディター ビューの座標を取得します。Version 17.2 以上で利用できます。 | (RECT\*)pRect | 成功すると TRUE を、失敗すると FALSE を返します。 |
| EI\_REFRESH\_COMMON\_SETTINGS | 共通の設定をロードし EmEditor ウィンドウを最新の情報に更新します。 | 使用されません。 | 使用されません。 |
| EI\_GET\_NEWLINE\_CODE | 文書で使用された改行コードを取得します。 | 使用されません。 | FLAG\_CR\_AND\_LF、FLAG\_CR\_ONLY、FLAG\_LF\_ONLY、または FLAG\_NEWLINE\_MIXED を返します。高速ビュー モードでは、EmEditor がファイル全体を読み取るまで FLAG\_ABORT を返します。 |
| EI\_GET\_MEMORY\_SIZE | 文書で使用されている1かたまりのメモリ サイズを取得します。既定値は、\[カスタマイズ\] ダイアログ ボックスの [\[高度\] ページ](../../dlg/customize/advanced/index) の \[メモリ サイズ\] テキスト ボックスで指定された値になります。 | 使用されません。 | (long)nBits<br>メモリ サイズを 2 の累乗の指数で返します。たとえば、27 は 128 MB (2 の 27 乗バイト) を意味します。 |
| EI\_SET\_MEMORY\_SIZE | 文書で使用される1かたまりのメモリ サイズを設定します。既定値は、\[カスタマイズ\] ダイアログ ボックスの [\[高度\] ページ](../../dlg/customize/advanced/index) の \[メモリ サイズ\] テキスト ボックスで指定された値になります。 | (long)nBits<br>必要なメモリ サイズを 2 の累乗の指数で指定します。たとえば、27 は 128 MB を意味します。 | 新しいメモリ サイズを 2 の累乗の指数で返します。文書がすでにより多くのメモリ サイズを使用している場合、この値は指定されたサイズよりも大きくなることがあります。 |
| EI\_GET\_BOOKMARK\_COUNT | 文書内のブックマークの数を取得します。 | 使用されません。 | 文書内のブックマークの数を返します。 |
| EI\_SYNC\_NOW | EmEditor に今すぐ同期を実行させます。 | (UINT)nFlags<br>次の値の組み合わせを指定します。<br>SYNC\_FLAG\_SEND, SYNC\_FLAG\_RECEIVE, SYNC\_FLAG\_FORCE, SYNC\_FLAG\_REFRESH\_UI | 使用されません。 |
| EI\_GET\_CHAR\_TYPE | 文字のタイプを取得します。Version 19.1 以上で利用できます。 | (LPCWSTR)pch | 文字のタイプを返します。次のタイプのいずれかになります。<br>CHAR\_NULL, CHAR\_SPACE, CHAR\_MARK, CHAR\_ALPHANUMERIC, CHAR\_KANA , CHAR\_KANA\_MARK , CHAR\_DB\_SPACE, CHAR\_DB\_MARK, CHAR\_DB\_ALPHANUMERIC, CHAR\_DB\_HIRA, CHAR\_DB\_KATA, CHAR\_DB\_KANJI, CHAR\_DB\_KANA\_MARK, CHAR\_SECOND\_DB, CHAR\_HANGUL, CHAR\_DB\_HANGUL |
| EI\_FILE\_POS\_TO\_LOGICAL | ファイル位置を論理位置に変換します。Version 20.1 以上で利用できます。 | (FILE\_POS\_INFO\*)pFilePosInfo | 使用されません。 |
| EI\_LOGICAL\_TO\_FILE\_POS | 論理位置をファイル位置に変換します。Version 20.1 以上で利用できます。 | (FILE\_POS\_INFO\*)pFilePosInfo | 使用されません。 |
| EI\_CELL\_TO\_LOGICAL | セル位置を論理位置に変換します。Version 20.1 以上で利用できます。 | (CELL\_LOGICAL\_INFO\*)pCellLogicalInfo | 使用されません。 |
| EI\_LOGICAL\_TO\_CELL | 論理位置をセル位置に変換します。Version 20.1 以上で利用できます。 | (CELL\_LOGICAL\_INFO\*)pCellLogicalInfo | 使用されません。 |
| EI\_IS\_VERY\_DARK | システムでダーク モードがサポートされているか調べ、サポートされている場合、ユーザーが非常に暗いモードを選択しているかを調べます。Version 20.5 以上で利用できます。 | 使用されません。 | ユーザーが非常に暗いモードを選択していると TRUE を返し、そうでない場合 FALSE を返します。ただし、システムでダーク モードがサポートされていない場合は NOT\_SUPPORTED を返します。 |
| EI\_WM\_INITDIALOG | 非常に暗いモードをサポートするために、ダイアログ プロシージャーの WM\_INITDIALOG メッセージの中で呼ばれます。Version 20.5 以上で利用できます。 | (HWND)hWnd | 使用されません。 |
| EI\_WM\_CTLCOLOR | 非常に暗いモードをサポートするために、ダイアログ プロシージャーの WM\_CTLCOLORDLG、WM\_CTLCOLORSTATIC、WM\_CTLCOLOREDIT、WM\_CTLCOLORBTN、WM\_CTLCOLORLISTBOX メッセージの中で呼ばれます。Version 20.5 以上で利用できます。 | (WPARAM)wParam<br>WM\_CTLCOLORxxx メッセージの wParam を渡すことができます。 | 非常に暗いモードが選択されている場合、ブラシを返します。この値をダイアログ プロシージャーの戻り値に渡す必要があります。 |
| EI\_WM\_THEMECHANGED | 非常に暗いモードをサポートするために、ダイアログ プロシージャーの WM\_THEMECHANGED メッセージの中で呼ばれます。Version 20.5 以上で利用できます。 | (HWND)hWnd | 使用されません。 |
| EI\_INIT\_LISTVIEW | 非常に暗いモードをサポートするために、リストビュー コントロールを初期化します。Version 20.5 以上で利用できます。 | (HWND)hWnd | 使用されません。 |
| EI\_GET\_VIEW\_FONT | 現在、選択されているエディター フォントへのハンドルを取得します。Version 20.7 以上で利用できます。 | 使用されません。 | (HFONT)hFont |
| EI\_GET\_HIDE\_QUOTES | CSV セル選択モードで \[引用符で囲まないで/エスケープしないで表示\] が有効かどうかを示すフラグを取得します。Version 20.7 以上で利用できます。 | 使用されません。 | (BOOL)bHideQuotes |
| EI\_SET\_HIDE\_QUOTES | \[引用符で囲まないで/エスケープしないで表示\] を有効にするかどうかを設定します。TRUE を指定すると、セル選択モードもオンになります。文書が CSV モードでない場合、TRUE を指定しても何も起こりません。FALSE を指定すると、以前の選択モードに戻ります。Version 20.7 以上で利用できます。 | (BOOL)bHideQuotes | 使用されません。 |
| EI\_ENABLE\_WM\_CHAR | 内部で使用されます。Version 20.8 以上で利用できます。 | 使用されません。 | 内部で使用されます。 |
| EI\_GET\_SYNC | 同期フォルダーへのパスを取得します。Version 20.9 以上で利用できます。 | (LPWSTR)szDir<br>フォルダー名を取得するバッファーへのポインターを指定します。バッファーには、NULL 文字を含めて MAX\_PATH 文字分を確保しておく必要があります。 | SYNC\_SETTINGS\_SEND、SYNC\_SETTINGS\_RECEIVE、SYNC\_VIA\_NETWORK\_FOLDER の組み合わせを返します。このコンピューターが同期フォルダーに参加するまでは、SYNC\_SETTINGS\_SEND は含まれません。プラグインの同期が有効でない場合、同期フォルダーにアクセスできない場合、または szDir が NULL の場合は 0 を返します。 |
| EI\_GET\_SPLIT | 分割の状態を取得します。Version 21.4 以上で利用できます。 | 使用されません。 | 次の値のどれかを返します:<br>SPLIT\_NONE, SPLIT\_HORZ, SPLIT\_VERT, SPLIT\_BOTH, SPLIT\_2\_HORZ, SPLIT\_2\_VERT |
| EI\_GET\_SUM | 選択範囲に含まれる数の合計と出現数を取得します。アクティブなドキュメントのみ使用できます。Version 21.5 以上で利用できます。 | (SUM\_INFO\*)pSumInfo<br>cbSize フィールドには sizeof(SUM\_INFO) を設定する必要があります。 | cbSize が正しく、アクティブなビューがある場合は TRUE を、それ以外の場合は FALSE を返します。合計を計算できない場合、その他のフィールドは変更されません。 |
| EI\_GET\_CONFIG | 選択されている構成の名前を取得します。Version 21.8 以上で利用できます。 | 構成の名前を取得するバッファーへのポインターを指定します。バッファーには、NULL 文字を含めて MAX\_CONFIG\_NAME 文字分を確保しておく必要があります。 | 使用されません。 |
| EI\_SET\_CONFIG | 指定する構成に変更します。Version 21.8 以上で利用できます。 | 構成の名前を指定します。 | (BOOL)bSuccess |
| EI\_SAVE\_FILE | 文書を指定した名前で保存します。その後、文書の名前はこの名前になります。コピーを保存するには、bReplace = FALSE を指定して [Editor\_DocSaveFileW](../macro/editor_docsavefilew) を使用してください。Version 21.8 以上で利用できます。 | (LPCWSTR)pszFileName<br> 完全パスのファイル名を指定します。NULL を指定すると、「名前を付けて保存」ダイアログ ボックスが表示されます。 | (BOOL)bSuccess |
| EI\_INDEX\_TO\_DOC\_REAL | ドキュメントのインデックスからハンドルに変換します。EI\_INDEX\_TO\_DOC と異なり、このコマンドは分割ウィンドウ内の個々の文書を数えます。Version 21.8 以上で利用できます。 | ドキュメントの 0 を基底とするインデックスを指定します。 | (HEEDOC)hDoc<br>ドキュメントへのハンドルを返します。該当するドキュメントがない場合は NULL を返します。 |
| EI\_DOC\_TO\_INDEX\_REAL | ドキュメントのハンドルからインデックスに変換します。EI\_DOC\_TO\_INDEX と異なり、このコマンドは分割ウィンドウ内の個々の文書を数えます。Version 21.8 以上で利用できます。 | ドキュメントへのハンドルを指定します。 | (int)nIndex<br>ドキュメントの 0 を基底とするインデックスを返します。ドキュメントがこのフレーム ウィンドウにない場合は -1 を返します。 |
| EI\_GET\_TITLE | EI\_SET\_TITLE で設定されたタイトルを取得します。タイトルが設定されていない場合は、空の文字列を取得します。EmEditor が表示するタイトルを取得するには、EI\_GET\_FULL\_TITLEW または EI\_GET\_SHORT\_TITLEW を使用してください。Version 21.8 以上で利用できます。 | (STRING\_BUF\*)pStringBuf<br> タイトルを取得するための [STRING\_BUF 構造体](../structure/string_buf) へのポインターを指定します。0 を指定すると、戻り値は必要なバッファーのサイズになります。 | (size\_t)cch<br>lParam が 0 の場合、終端の NULL 文字を含めた、必要なバッファーのサイズを文字単位で返します。それ以外の場合は使用されません。 |
| EI\_SET\_TITLE | 現在の文書のタイトルを設定します。タイトルには長いタイトルと短いタイトルを LF (\\n) で区切って指定することができます。Version 21.8 以上で利用できます。 | (LPCWSTR)pszTitle<br>新しいタイトルを指定します。空の文字列を指定すると、通常のタイトルに戻ります。NULL は指定しないでください。 | (HRESULT)hr<br>失敗すると負の値を返します。 |
| EI\_SET\_WEB | Webブラウザーのフラグを設定します。Version 23.0 以上で利用できます。 | (UINT)nFlags<br> FLAG\_OPEN\_WEB、FLAG\_CLOSE\_WEB、FLAG\_FOCUS\_WEB の組み合わせを指定します。 | 使用されません。 |
| EI\_OPEN\_WEB | 指定する URL の Webサイトを開きます。Version 23.0 以上で利用できます。 | (LPCWSTR)pszURL<br> URL を指定します。 | (BOOL)bSuccess<br>成功すると TRUE を、失敗すると FALSE を返します。 |
| EI\_GET\_MARKDOWN\_PREVIEW | Markdown デザイン ビューかどうかを取得します。Version 24.4 以上で利用できます。 | 使用されません。 | (BOOL)bMarkdownPreview<br> TRUEなら Markdown デザイン ビューになります。 |
| EI\_SET\_MARKDOWN\_PREVIEW | Markdown デザイン ビューが使用されているかどうかを示すフラグを設定します。ビューを開いたり閉じたりはしません。Version 24.4 以上で利用できます。 | (BOOL)bMarkdownPreview<br> TRUEなら Markdown デザイン ビューになります。 | 使用されません。 |
| EI\_IS\_CHATAI\_INSTALLED | ChatAI プラグインがインストールされているかどうかを取得します。Version 25.0 以上で利用できます。 | 0 を指定する必要があります。 | (BOOL)bInstalled<br> TRUEならインストールされています。 |
| EI\_RESET\_BOOKMARK | 文書内の指定するブックマーク、またはすべての開いている文書のすべてのブックマークを解除します。Version 25.1 以上で利用できます。 | (INT\_PTR)y<br> ブックマークを解除する論理行を 0 を基底として指定します。-1 を指定すると、すべての開いている文書のすべてのブックマークを解除します。 | 使用されません。 |
| EI\_BRING\_CUSTOM\_BAR\_TOP | 指定するカスタム バーを手前に表示します。Version 25.1 以上で利用できます。 | (HWND)hwndClient<br>クライアント ウィンドウを指定します。 | (int)iCustomBar<br>カスタム バーが見つかった場合はカスタム バーの位置、見つからない場合は -1 を返します。 |
| EI\_GET\_FAST\_VIEW | 文書が高速ビュー モードかどうかを取得します (EmEditor Professional 26.3 以上のみ)。Version 26.3 以上で利用できます。 | 使用されません。 | (BOOL)bFastView<br> TRUEなら高速ビュー モードです。 |
| EI\_GET\_FAST\_VIEW\_DIFF\_PATH | ファイルの高速ビュー モードの差分ファイルのパスを取得します (EmEditor Professional 26.4 以上のみ)。ファイルの差分ファイルが見つからない場合は、\[差分を保存\] コマンドが差分ファイルを保存するパスを取得します。Version 26.4 以上で利用できます。 | (FAST\_VIEW\_DIFF\_PATH\_INFO\*)pInfo<br> [FAST\_VIEW\_DIFF\_PATH\_INFO](../structure/fast_view_diff_path_info) 構造体へのポインターを指定します。 | (size\_t)cch<br> 終端の NULL を含まない、パスの文字数。失敗した場合は 0 です。 |
| EI\_GET\_TOOLBAR\_ICON\_STYLE | ツール バーのアイコンのスタイルを取得します (EmEditor Professional 26.5 以上のみ)。 | 使用されません。 | (int)nStyle<br> TOOLBAR\_ICON\_STYLE\_CLASSIC (0) または TOOLBAR\_ICON\_STYLE\_MODERN (1) を返します。以前のバージョンでは 0 を返します。 |
| EI\_GET\_TOOLBAR\_TEXT\_COLOR | ツール バーの文字色を取得します。この色は、モダン アイコンの画像の色でもあります (EmEditor Professional 26.5 以上のみ)。Version 26.5 以上で利用できます。 | 使用されません。 | (COLORREF)clrText<br> 文字色の RGB 値を返します。 |

`iDoc`

操作対象のドキュメントのタブのインデックスを指定します。wParam の上位ワードには、1 を基底とするインデックスを指定します。タブの分割ウィンドウに 2 つのドキュメントがある場合は、アクティブなドキュメントが操作対象になります。 wParam の上位ワードに 0 を指定すると、現在アクティブなドキュメントが操作対象になります。nCmd によっては、使用されないこともあります。その場合は、wParam の上位ワードに 0 を指定する必要があります。

`lParam`

nCmd によって意味が異なります。

## 戻り値

nCmd によって意味が異なります。

## バージョン

Version 3.00 以上で利用できます。ただし、iDoc パラメーターは Version 5.00 以上で利用できます。
