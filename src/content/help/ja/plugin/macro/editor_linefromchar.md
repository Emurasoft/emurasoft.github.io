# Editor\_LineFromChar

指定したシリアル位置を含む行の、0 を基底とする行番号を返します。シリアル位置は、テキスト全体の先頭からの文字の位置で、0 を基底とします。改行も数えます。CR+LF は 2 文字、CR のみまたは LF のみは 1 文字と数えます。このインライン関数を使うか、または [EE\_LINE\_FROM\_CHAR メッセージ](../message/ee_line_from_char) を直接送ることができます。

```cpp
UINT_PTR Editor_LineFromChar( HWND hwnd, int nLogical, UINT_PTR nSerialIndex );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nLogical`

次のうちのいずれかを指定します。

| 定数 | 説明 |
| --- | --- |
| POS\_VIEW | 表示座標 |
| POS\_LOGICAL\_A | 論理座標 (2バイト文字を 2 と数えます) |
| POS\_LOGICAL\_W | 論理座標 (2バイト文字を 1 と数えます) |

`nSerialIndex`

シリアル位置を指定します。このパラメーターに (UINT\_PTR)(-1) を指定すると、EE\_LINE\_FROM\_CHAR は、現在行 (カーソル位置の行) の行番号を返します。

## 戻り値

行番号を返します。Version 26.5.3 以前では、高速ビュー モードの場合、表示座標でもフィルターで隠された行が数えられます。

## 例

次の例では、文書の 1,000 番目の文字がある行の番号を表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	// どちらの番号も 0 から始まる。
	const UINT_PTR y = Editor_LineFromChar( hwndView, POS_LOGICAL_W, 999 );
	WCHAR sz[80];
	swprintf_s( sz, L"The 1,000th character is on line %Iu.", y + 1 );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。
