# フレームワークの関数

[プラグイン ライブラリ](https://github.com/Emurasoft/emeditor-plugin-library)のヘッダー ファイル `etlframe.h` には、クラス テンプレート `CETLFrame` といくつかの関数が含まれています。作成するクラスは、`CETLFrame` から派生させます。 {{win}}

## ヘッダーをインクルードする前に

| 名前 | 説明 |
| --- | --- |
| `ETL_FRAME_CLASS_NAME` | 作成するクラスの名前です。必ず定義してください。 |
| `VERIFY(f)` | リリース ビルドでも `f` を評価する必要があります。必ず定義してください。 |
| `EE_EXTERN_ONLY` | ヘッダーを複数の `.cpp` ファイルでインクルードする場合に、1 つを除くすべてのファイルで定義します。 |

1 つの `.cpp` ファイルに `_ETL_IMPLEMENT` と書いてください。これにより、クラスのオブジェクトを作成、削除する関数が定義されます。

## クラスに必要な関数

| 関数 | 呼び出される時 |
| --- | --- |
| `void OnCommand( HWND hwndView )` | ユーザーがプラグインを実行した時。 |
| `void OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )` | 1 つ以上の[イベント](../event/index)が発生した時。EVENT\_CREATE と EVENT\_CLOSE では呼び出されません。EVENT\_CREATE\_FRAME と EVENT\_CLOSE\_FRAME を使用してください。 |
| `BOOL QueryStatus( HWND hwndView, LPBOOL pbChecked )` | EmEditor がメニューまたはツール バーを描画する時。 |
| `BOOL QueryProperties( HWND hDlg )` | [EP\_QUERY\_PROPERTIES](../plugin_message/ep_query_properties): 設定用のダイアログ ボックスがある場合は TRUE を返します。 |
| `BOOL SetProperties( HWND hDlg )` | [EP\_SET\_PROPERTIES](../plugin_message/ep_set_properties): ダイアログ ボックスを表示します。 |
| `BOOL QueryUninstall( HWND hDlg )` | [EP\_QUERY\_UNINSTALL](../plugin_message/ep_query_uninstall) |
| `BOOL SetUninstall( HWND hDlg, LPWSTR pszCommand, LPWSTR pszParam )` | [EP\_SET\_UNINSTALL](../plugin_message/ep_set_uninstall) |
| `BOOL PreTranslateMessage( HWND hwndView, MSG* pMsg )` | [EP\_PRE\_TRANSLATE\_MSG](../plugin_message/ep_pre_translate_msg): キーを処理した場合は TRUE を返します。 |
| `BOOL UseDroppedFiles( HWND hwndView )` | [EP\_USE\_DROPPED\_FILES](../plugin_message/ep_use_dropped_files) |
| `BOOL DisableAutoComplete( HWND hwndView )` | [EP\_DISABLE\_AUTO\_COMPLETE](../plugin_message/ep_disable_auto_complete) |
| `LRESULT UserMessage( HWND hwndView, WPARAM wParam, LPARAM lParam )` | [EP\_USER\_MSG](../plugin_message/ep_user_msg) |

クラスには、関数 `LRESULT SyncNow( HWND hwnd, UINT nFlags )` を追加することもできます。EmEditor は [EP\_SYNC\_NOW](../plugin_message/ep_sync_now) でこの関数を呼び出します。クラスにこの関数がない場合、フレームワークは 0 を返します。

このほか、クラスには[CETLFrame 内部で必要なメンバー変数](../member_variables/index)の定数も必要です。

## CETLFrame のメンバー

| メンバー | 説明 |
| --- | --- |
| `HWND m_hWnd` | オブジェクトが属する EmEditor のウィンドウ (フレーム) のハンドルです。 |
| `int GetProfileInt( LPCWSTR lpszEntry, int nDefault )` | プラグインの設定から数値を読み取ります。 |
| `void GetProfileString( LPCWSTR lpszEntry, LPWSTR lpszBuf, DWORD cchBufSize, LPCWSTR lpszDefault )` | 文字列を読み取ります。 |
| `DWORD GetProfileBinary( LPCWSTR lpszEntry, LPBYTE lpBuf, DWORD cbBufSize )` | 構造体などのデータを読み取ります。バイト数、または 0 を返します。 |
| `void WriteProfileInt( LPCWSTR lpszEntry, int nValue )` | 数値を保存します。 |
| `void WriteProfileString( LPCWSTR lpszEntry, LPCWSTR lpszValue )` | 文字列を保存します。 |
| `void WriteProfileBinary( LPCWSTR lpszEntry, const LPBYTE lpBuf, DWORD cbBufSize, bool bVariableSize )` | データを保存します。サイズが変わる可能性がある場合は、`bVariableSize` に true を指定します。 |
| `void EraseEntry( LPCWSTR lpszEntry )` | 1 つの値を削除します。 |
| `void EraseProfile()` | プラグインのすべての設定を削除します。 |

## 関数

| 関数 | 説明 |
| --- | --- |
| `CETLFrameX* GetFrame( HWND hwnd )` | ビュー、フレーム、バー、またはダイアログ ボックスに対応するオブジェクトを返します。オブジェクトがない場合は NULL を返します。`GetFrameFromView` と `GetFrameFromDlg` も同じ動作をします。 |
| `CETLFrameX* GetFrameFromFrame( HWND hwndFrame )` | フレームのハンドルに対応するオブジェクトを返します。 |
| `HINSTANCE EEGetInstanceHandle()` | プラグインのインスタンス ハンドルを返します。 |
| `HINSTANCE EEGetLocaleInstanceHandle()` | 文字列を含む DLL のインスタンス ハンドルを返します。どの DLL になるかは、`_USE_LOC_DLL` によって決まります。 |
| `WORD EEGetCmdID()` | プラグインのコマンド ID を返します。 |
| `BOOL GetModuleFile( LPWSTR szFileName )` | フォルダーと拡張子を除いた、プラグインのファイル名を返します。バッファーには MAX\_PATH 文字のサイズが必要です。 |
| `void GetModuleFilePath( LPCWSTR szFile, LPWSTR szPath )` | プラグインのフォルダーにあるファイル `szFile` の完全なパスを返します。バッファーには MAX\_PATH 文字のサイズが必要です。 |

`GetFrame` は、基底クラスへのポインターを返します。`static_cast<CMyFrame*>( GetFrame( hwnd ) )` で変換してください。

## 関連項目

- [最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)
- [設定を保存する (チュートリアル)](../tutorial/settings)
- [複数のウィンドウに対応する (チュートリアル)](../tutorial/windows)
- [フレームワークを使用せずにプラグインを作成する (チュートリアル)](../tutorial/no_framework)
