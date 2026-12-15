# エクスポートする関数

| 関数 | 説明 |
| --- | --- |
| `void OnCommand( HWND hwndView )` | メニューかツールバーからプラグインを選択したときに呼び出されます |
| `BOOL QueryStatus( HWND hwndView, LPBOOL pbChecked )` | プラグインが実行可能か、またはチェックされた状態かを調べます |
| `void OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )` | 状態が変更されたときに [イベント](../event/index) が指定されて呼び出されます |
| `UINT GetMenuTextID()` | プラグインのメニューアイテムテキストのリソースIDを取得します。戻り値が 0 の場合、EmEditor はテキストを取得するために [EP\_GET\_MENU\_TEXT](../plugin_message/ep_get_menu_text) メッセージを送ります。 |
| `UINT GetStatusMessageID()` | ステータスバーテキストとツールバーのツール チップ用テキストを \\n で結合した文字列のリソースIDを取得します。戻り値が 0 の場合、EmEditor はテキストを取得するために [EP\_GET\_STATUS\_MESSAGE](../plugin_message/ep_get_status_message) メッセージを送ります。 |
| `UINT GetBitmapID()` | ツールバーに表示されるプラグイン ボタンのビットマップのリソースIDを取得します |
| `LRESULT PlugInProc( HWND hwnd, UINT nMsg, WPARAM wParam, LPARAM lParam )` | [プラグインへのメッセージ](../plugin_message/index) を使って、さまざまな設定や取得を行います。 |

各関数は、`__stdcall` 呼び出し規約で `extern "C"` としてエクスポートする必要があります。サンプルのプラグインでは、DEF ファイルでこの順番どおりにエクスポートしています。EmEditor は関数を名前で検索します。PlugInProc は省略できます。それ以外の関数が 1 つでも欠けていると、EmEditor はそのプラグインを無効にします。詳しくは、サンプルを参考にしてください。
