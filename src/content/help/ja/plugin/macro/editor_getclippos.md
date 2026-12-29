# Editor\_GetClipPos

クリップボード履歴にある現在の位置を取得します。このインライン関数を使うか、または [EE\_CLIP\_HISTORY](../message/ee_clip_history) メッセージを直接送ることができます。

```cpp
int Editor_GetClipPos( HWND hwnd );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

## 戻り値

クリップボード履歴にある現在の位置を返します。失敗すると、戻り値は -1 です。

## 例

次の例では、\[クリップボード リングの回転\] コマンドが次に挿入する項目の位置を表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[80];
	swprintf_s( sz, L"Position: %d", Editor_GetClipPos( hwndView ) );
	Editor_SetStatusW( hwndView, sz );
}
```

## バージョン

Version 9.00 以上で利用できます。
