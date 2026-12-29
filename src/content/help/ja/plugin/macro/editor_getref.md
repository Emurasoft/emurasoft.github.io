# Editor\_GetRef

指定するプラグインの参照数を返します。このインライン関数を使うか、または [EE\_GET\_REF](../message/ee_get_ref) メッセージを直接送ることができます。通常、EmEditorのプラグイン設定ダイアログ ボックスで使用されます。

```cpp
int Editor_GetRef( HWND hwnd, ATOM atom );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`atom`

プラグインのファイル名 (たとえば `WordCount.dll`) のグローバル アトム (`GlobalAddAtom`) を指定します。プラグインが PlugIns フォルダーの直下にない場合は、このフォルダーからの相対パスを使用します。

## 戻り値

指定するプラグインの参照数を返します。戻り値が 0 以下の場合は、安全に、指定するプラグインを EmEditor からアンロードできることを示します。

## 例

次の例では、\[単語数\] プラグインの参照数を表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const ATOM atom = GlobalAddAtomW( L"WordCount.dll" );
	if( atom == 0 )  return;
	WCHAR sz[80];
	swprintf_s( sz, L"Reference number: %d", Editor_GetRef( hwndView, atom ) );
	GlobalDeleteAtom( atom );
	Editor_SetStatusW( hwndView, sz );
}
```
