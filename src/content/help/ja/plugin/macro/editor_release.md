# Editor\_Release

プラグインの参照数を1つ減少させます。このインライン関数を使うか、または [EE\_RELEASE メッセージ](../message/ee_release) を直接送ることができます。

```cpp
int Editor_Release( HWND hwnd, HINSTANCE hInstance );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`hInstance`

プラグインのインスタンス ハンドルを指定します。

## 戻り値

プラグインの参照数を1つ減少させた後の参照数を返します。戻り値が 0 以下の場合は、安全に、指定するプラグインを EmEditor
からアンロードできることを示します。

## 例

次の例では、プラグイン自身の参照数を増やし、その後で元に戻します。スレッドの実行中など、しばらくの間 EmEditor にプラグインをアンロードさせたくない場合に使用します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const int nRef = Editor_AddRef( hwndView, EEGetInstanceHandle() );   // ここから先、プラグインはアンロードされない
	const int nRef2 = Editor_Release( hwndView, EEGetInstanceHandle() );   // プラグインがアンロードされてもよい

	WCHAR sz[80];
	swprintf_s( sz, L"With the reference: %d, without it: %d", nRef, nRef2 );
	Editor_SetStatusW( hwndView, sz );
}
```
