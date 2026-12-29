# Editor\_Free

指定するプラグインを解放します。このインライン関数を使うか、または [EE\_FREE](../message/ee_free)
メッセージを直接送ることができます。通常、EmEditorのプラグイン設定ダイアログ ボックスで使用されます。

EmEditor は、プラグインの参照数を確認しません。他のプラグインが使用している可能性がある場合は、先に [EE\_GET\_REF](../message/ee_get_ref) で参照数を確認してください。プラグインが自分自身を解放してはいけません。

```cpp
BOOL Editor_Free( HWND hwnd, ATOM atom );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`atom`

プラグインのファイル名 (たとえば `WordCount.dll`) のグローバル アトム (`GlobalAddAtom`) を指定します。プラグインが PlugIns フォルダーの直下にない場合は、このフォルダーからの相対パスを使用します。

## 戻り値

プラグインの解放に成功したら TRUE を返します。失敗すると FALSE を返します。

## 例

次の例では、ほかのプラグインが使用していない場合に、プラグイン WordCount.dll を解放します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const ATOM atom = GlobalAddAtomW( L"WordCount.dll" );
	if( Editor_GetRef( hwndView, atom ) <= 0 ){   // ほかのプラグインは使用していない
		const BOOL b = Editor_Free( hwndView, atom );
		Editor_SetStatusW( hwndView, b ? L"The plug-in was freed." : L"The plug-in is not loaded." );
	}
	GlobalDeleteAtom( atom );
}
```
