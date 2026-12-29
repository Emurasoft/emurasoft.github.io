# エクスポートする関数

| 関数 | 説明 |
| --- | --- |
| `void OnCommand( HWND hwndView )` | メニュー、ツール バー、キーボード ショートカット、またはマクロ ([ExecutePlugin メソッド](../../macro/editor/editor_executeplugin)) からプラグインを実行したときに呼び出されます。 |
| `BOOL QueryStatus( HWND hwndView, LPBOOL pbChecked )` | プラグインの状態を調べます。コマンドが実行可能な場合は TRUE を返し、コマンドをチェックされた状態で表示する場合は `*pbChecked` に TRUE を設定します。 |
| `void OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )` | 状態が変更されたときに呼び出されます。`nEvent` には 1 つ以上の [イベント](../event/index) が指定されるため、各イベントをビット フラグとして調べてください。EVENT\_CLOSE では、通常、`hwndView` は NULL です。 |
| `UINT GetMenuTextID()` | プラグインのメニュー項目のテキストのリソース ID を取得します。戻り値が 0 の場合、EmEditor はテキストを取得するために [EP\_GET\_MENU\_TEXT](../plugin_message/ep_get_menu_text) メッセージを送ります。 |
| `UINT GetStatusMessageID()` | ステータス バーのテキストとツール バーのツール チップ用テキストを \\n で結合した文字列のリソース ID を取得します。戻り値が 0 の場合、EmEditor はテキストを取得するために [EP\_GET\_STATUS\_MESSAGE](../plugin_message/ep_get_status_message) メッセージを送ります。 |
| `UINT GetBitmapID()` | ツール バーに表示されるプラグイン ボタンのビットマップのリソース ID を取得します。EmEditor は最初に [EP\_GET\_BITMAP](../plugin_message/ep_get_bitmap) メッセージを送り、結果が 0 の場合、またはプラグインが PlugInProc をエクスポートしていない場合にだけ、この関数を呼び出します。 |
| `LRESULT PlugInProc( HWND hwnd, UINT nMsg, WPARAM wParam, LPARAM lParam )` | 設定の取得や変更を行う [プラグインへのメッセージ](../plugin_message/index) を受け取ります。 |

各関数は、`__stdcall` 呼び出し規約で `extern "C"` としてエクスポートする必要があります。サンプルのプラグインでは、DEF ファイルでこの順番どおりにエクスポートしています。EmEditor は関数を名前で検索します。

PlugInProc は省略できます。OnEvents がない場合、EmEditor はそのプラグインを読み込みません。それ以外の関数がない場合、EmEditor はプラグインを読み込みますが、その関数が最初に必要になったときにプラグインを無効にします。

詳しくは、[GitHub のサンプル プラグイン](https://github.com/Emurasoft)を参照してください。

フレームワークを使用しない小さな例については、[フレームワークを使用せずにプラグインを作成する (チュートリアル)](../tutorial/no_framework)を参照してください。
