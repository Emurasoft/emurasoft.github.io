# STRING\_BUF

[EE\_INFO メッセージ](../message/ee_info) で使用します。

```cpp
typedef struct _STRING_BUF {
	LPWSTR pBuf;
	UINT cchBuf;
} STRING_BUF;
```

## フィールド

`pBuf`

文字列を取得するバッファーを指定します。

`cchBuf`

バッファーのサイズを文字数で指定します。

## 例

メッセージを送る前に `pBuf` と `cchBuf` を設定します。バッファーには、パス全体が入る大きさが必要です。EI\_GET\_FILE\_NAME\_EX では、必要なサイズは返されないため、32768 文字のバッファーを使ってください。EI\_GET\_TITLE では、先に lParam に 0 を指定してメッセージを送り、必要なサイズを取得してください。次の例では、文書のパスをステータス バーに表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::vector<WCHAR> buf( 32768 );   // MAX_PATH より長いパスも取得できる
	STRING_BUF sb = { buf.data(), (UINT)buf.size() };
	Editor_Info( hwndView, EI_GET_FILE_NAME_EX, (LPARAM)&sb );
	Editor_SetStatusW( hwndView, buf.data() );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 20.6 以上で利用できます。
