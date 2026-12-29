# イベント

使用例については、[イベントに応答する (チュートリアル)](../tutorial/events)を参照してください。

| イベント名 | 説明 |
| --- | --- |
| EVENT\_CARET\_MOVED | カーソル位置が移動した時に呼ばれます。 |
| EVENT\_CHANGE | テキストの内容が変更された時に呼ばれます。 |
| EVENT\_CHAR | 文字が挿入された時に呼ばれます。LOWORD(lParam) は挿入された文字の Unicode 文字コードを表します。 |
| EVENT\_CLOSE | EmEditor が終了する直前、またはプラグインが解放される前、またはユーザーが [\[プラグインの設定\] ダイアログ ボックス](../../dlg/plugins/index) からプラグインをアンインストールしようとした時に呼ばれます。プラグインは、このイベントを受け取ったら、ただちに使用中のリソースを解放して、プラグイン DLL ファイルが削除可能な状態にする必要があります。このイベントでは、 [OnEvents 関数](../exports/index) の第 1 引数 hwnd は、通常は NULL になりますが、ビューのウィンドウ ハンドルになる場合もあります。ただし、このイベントが呼ばれても、必ずしもプラグインが解放されるとは限りません。 |
| EVENT\_CLOSE\_FRAME | EmEditor フレーム ウィンドウが閉じられる時に呼ばれます。(EmEditor Version 5.00 以上で対応) |
| EVENT\_CONFIG\_CHANGED | 現在の構成のプロパティが変更された時に呼ばれます。新しいドキュメントが作成された時にも呼ばれます。ファイルを開いた時やドキュメントを切り替えた時には、通常は呼ばれないため、これらを検出するには EVENT\_FILE\_OPENED と EVENT\_DOC\_SEL\_CHANGED を使用してください。 |
| EVENT\_CREATE | EmEditor が起動した直後、またはプラグインを追加した時に呼ばれます。LOWORD(lParam) は、プラグイン自身のコマンド ID を示します。 |
| EVENT\_CREATE\_FRAME | 新しい EmEditor フレーム ウィンドウが作成された時に呼ばれます。タブの有効、無効が切り替えられた時や、プラグインが再読み込みされた後にも、開いているフレーム ウィンドウごとに呼ばれます。LOWORD(lParam) は、プラグイン自身のコマンド ID を示します。(EmEditor Version 5.00 以上で対応) |
| EVENT\_CUSTOM\_BAR\_CLOSED | カスタム バーが閉じられた後に呼ばれます。EmEditor は、カスタム バーを閉じるときに、そのクライアント ウィンドウに対して、DestroyWindow() を呼びます。lParam には、 [CUSTOM\_BAR\_CLOSE\_INFO 構造体](../structure/custom_bar_close_info) へのポインターが格納されます。このイベントはすべてのプラグインに送られ、EmEditor 自身のカスタム バーに対しても送られるため、nID メンバーを自分のカスタム バーの ID と比較してください。(EmEditor Version 6.00 以上で対応) |
| EVENT\_CUSTOM\_BAR\_CLOSING | カスタム バーが閉じられる直前に呼ばれます。lParam には、 [CUSTOM\_BAR\_CLOSE\_INFO 構造体](../structure/custom_bar_close_info) へのポインターが格納されます。このイベントはすべてのプラグインに送られ、EmEditor 自身のカスタム バーに対しても送られるため、nID メンバーを自分のカスタム バーの ID と比較してください。(EmEditor Version 6.00 以上で対応) |
| EVENT\_DOC\_CLOSE | ドキュメントが閉じる直前に呼ばれます。lParam には、閉じられるドキュメントへのハンドル (HEEDOC) が格納されます。 (EmEditor Version 5.00 以上で対応) |
| EVENT\_DOC\_SEL\_CHANGED | アクティブなドキュメントが変更された時に呼ばれます。(EmEditor Version 5.00 以上で対応) |
| EVENT\_DROPPED | EmEditor フレーム ウィンドウにファイルがドロップされました。(EmEditor Version 8.00 以上で対応) |
| EVENT\_FILE\_OPENED | ファイルを開いた直後に呼ばれます。 |
| EVENT\_HISTORY | テキストの内容が変更されるたびに呼ばれます。ただし、すべて置換では呼ばれません。また、元に戻す、やり直しでは、1 回の操作につき最大 1 回だけ呼ばれます。lParam には [HISTORY\_INFO 構造体](../structure/history_info) へのポインターが格納されます。(EmEditor Version 9.00 以上で対応) |
| EVENT\_IDLE | アイドル時に呼ばれます。(EmEditor Version 6.00 以上で対応) |
| EVENT\_KILL\_FOCUS | フォーカスを失った時に呼ばれます。 |
| EVENT\_MODIFIED | 更新した状態、または更新されていない状態に変わった時に呼ばれます。 |
| EVENT\_SAVING | ドキュメントが保存される直前に呼ばれます。lParam には、保存されるドキュメントへのハンドル (HEEDOC) が格納されます。 (EmEditor Version 8.00 以上で対応) |
| EVENT\_SCROLL | スクロールバーの位置が変更された時に呼ばれます。 |
| EVENT\_SEL\_CHANGED | テキストの選択状態が変更された時に呼ばれます。 |
| EVENT\_SET\_FOCUS | フォーカスを取得したときに呼ばれます。 |
| EVENT\_TAB\_MOVED | タブが移動された時に呼ばれます。(EmEditor Version 5.00 以上で対応) |
| EVENT\_TEMP\_SAVING | ユーザーが一時テキストを保存しようとする時に呼ばれます。プラグインがファイルの保存に責任を負います。一時テキストが閉じられる時にも呼ばれます。この場合、nFlags メンバーは TEMP\_INFO\_QUIT になり、保存するテキストはありません。lParam には [TEMP\_INFO 構造体](../structure/temp_info) へのポインターが格納されます。このイベントはすべてのプラグインに送られるため、nID メンバーを自分の一時テキストの ID と比較してください。(EmEditor Version 9.00 以上で対応) |
| EVENT\_TOOLBAR\_CLOSED | カスタム ツール バーが閉じられた後に呼ばれます。EVENT\_CUSTOM\_BAR\_CLOSED メッセージと違い、クライアント ウィンドウに対して DestroyWindow() を呼びません。lParam には [TOOLBAR\_INFO 構造体](../structure/toolbar_info) へのポインターが格納されます。このイベントは、そのツール バーを開いたプラグインにだけ送られます。(EmEditor Version 7.00 以上で利用できます。) |
| EVENT\_TOOLBAR\_SHOW | カスタム ツール バーの表示/非表示が切り替えられた時 (RBBS\_HIDDEN スタイルが切り替えられた時) 呼ばれます。lParam には [TOOLBAR\_INFO 構造体](../structure/toolbar_info) へのポインターが格納されます。このイベントはすべてのプラグインに送られるため、nID メンバーを自分のツール バーの ID と比較してください。(EmEditor Version 7.00 以上で利用できます。) |
| EVENT\_UI\_CHANGED | UI が変更された時に呼ばれます。lParam は次の値のいずれかになります: UI\_CHANGED\_LANGUAGE (1)、UI\_CHANGED\_TOOLBARS (2)、UI\_CHANGED\_DPI (3)。UI\_CHANGED\_DPI は UI\_CHANGED\_LANGUAGE \| UI\_CHANGED\_TOOLBARS と等しいため、ビットを調べるのではなく、lParam をそれぞれの値と比較してください。このイベントは、Version 13.00 より前は EVENT\_LANGUAGE という名前でした。 |

イベントは、EmEditor から送信されプラグインで使用されます。 [OnEvents 関数](../exports/index) の
nEvent パラメーターで論理和として指定されます。1 回の呼び出しで複数のイベントが組み合わされることがあるため、`if( nEvent & EVENT_CHANGE )` のように、各イベントをビット フラグとして調べてください。

プラグインがイベントを処理している間は、そのプラグイン自身の操作によって発生するイベントのほとんどは送られません。EVENT\_CHAR や、カスタム バー、カスタム ツール バー、一時テキストのイベントなどは例外です。

これらの定数は、ヘッダー (plugin.h) で定義されています。
