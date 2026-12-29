# Editor\_GetOutlineLevel

指定する論理行のアウトラインのレベルを取得します。このインライン関数を使うか、または
[EE\_GET\_OUTLINE\_LEVEL](../message/ee_get_outline_level) メッセージを直接送ることができます。

```cpp
int Editor_GetOutlineLevel( HWND hwnd, INT_PTR nLogicalLine );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nLogicalLine`

アウトラインのレベルを取得したい論理行を指定します。最初の行は 0 です。

## 戻り値

指定する論理行のアウトラインのレベルを返します。エラーが発生すると -1 を返します。ディスク モードで開かれた文書 (EI\_IS\_LARGE\_DOC が TRUE を返す文書) の場合、または高速ビュー モードの場合もエラーになります。

## 例

次の例では、カーソルのある行のアウトラインのレベルを表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	WCHAR sz[80];
	swprintf_s( sz, L"Level: %d", Editor_GetOutlineLevel( hwndView, pt.y ) );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 6.00 以上で利用できます。
