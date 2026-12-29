# EP\_SYNC\_NOW

同期機能がサポートされていれば、プラグインへ今すぐ同期するように指示します。

EmEditor がこのメッセージを送るのは、\[カスタマイズ\] の [\[同期\] ページ](../../dlg/customize/sync/index)で \[サポートするプラグインを含める\] がチェックされている場合だけです。SYNC\_FLAG\_SEND は、ユーザーが \[今すぐ送信\] をクリックしたときと、Windows がスリープ状態になるときに届きます。SYNC\_FLAG\_RECEIVE は、ユーザーが設定した間隔ごとと、Windows がスリープ状態から復帰したとき、ユーザーが \[今すぐ受信\] をクリックしたときに届きます。プラグインの設定が変更されたときや、EmEditor が終了するときには、このメッセージは届きません。変更をすぐにほかのコンピューターに反映したい場合は、ユーザーが設定を変更したときにもファイルに書き込んでください。

```
EP_SYNC_NOW
hwnd = hwndView;
wParam = nFlags;
lParam = 0;
```

## パラメーター

`hwndView`

アクティブな EmEditor ビューのウィンドウ ハンドルが格納されています。

`nFlags`

このフラグには、次の値の組み合わせが含まれます。SYNC\_FLAG\_SEND と SYNC\_FLAG\_RECEIVE の両方が含まれることはありません。

| 値 | 意味 |
| --- | --- |
| SYNC\_FLAG\_SEND | プラグインは設定を送信します。 |
| SYNC\_FLAG\_RECEIVE | プラグインは設定を受信します。 |
| SYNC\_FLAG\_FORCE | SYNC\_FLAG\_RECEIVE と一緒に指定された場合、プラグインは設定ファイルのタイム スタンプが古くても設定を受信します。SYNC\_FLAG\_SEND と一緒に指定された場合、プラグインは同期フォルダーの設定の方が新しくても設定を送信します。 |
| SYNC\_FLAG\_REFRESH\_UI | プラグインは設定を受信した後、UI を更新します。 |

## 戻り値

戻り値は無視されます。

[フレームワーク](../framework/index)を使用する場合は、このメッセージが届くと、クラスの関数 `SyncNow` が呼び出されます。

## 例

次の例では、設定 `Interval` をほかのコンピューターと共有します。設定を同期フォルダー内の専用のファイルに書き込み、そこから読み込みます。[EI\_GET\_SYNC](../message/ee_info) は、フォルダーと、ユーザーが許可している方向を返します。クラスには、行 `LRESULT SyncNow( HWND hwnd, UINT nFlags );` を追加してください。

```cpp
LRESULT CMyFrame::SyncNow( HWND hwnd, UINT nFlags )
{
	WCHAR szFolder[MAX_PATH] = { 0 };
	const LRESULT nSync = Editor_Info( hwnd, EI_GET_SYNC, (LPARAM)szFolder );   // 同期フォルダーと、ユーザーが許可している方向
	if( nSync == 0 )  return 0;
	const std::wstring strFile = std::wstring( szFolder ) + L"\\MyPlugin.ini";

	if( ( nFlags & SYNC_FLAG_RECEIVE ) && ( nSync & SYNC_SETTINGS_RECEIVE ) ){
		WriteProfileInt( L"Interval", GetPrivateProfileIntW( L"MyPlugin", L"Interval", 10, strFile.c_str() ) );
	}
	if( ( nFlags & SYNC_FLAG_SEND ) && ( nSync & SYNC_SETTINGS_SEND ) ){
		const std::wstring str = std::to_wstring( GetProfileInt( L"Interval", 10 ) );
		WritePrivateProfileStringW( L"MyPlugin", L"Interval", str.c_str(), strFile.c_str() );
	}
	return 0;
}
```

## バージョン

Version 20.9 以上で利用できます。
