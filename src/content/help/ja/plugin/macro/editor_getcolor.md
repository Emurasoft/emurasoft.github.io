# Editor\_GetColor

指定する部分の文字色、背景色、スタイルを取得します。このインライン関数を使うか、または [EE\_GET\_COLOR](../message/ee_get_color) メッセージを直接送ることができます。

```cpp
BOOL Editor_GetColor( HWND hwnd, BOOL bFind, UINT nIndex, COLORREF* pclrText, COLORREF* pclrBack, int* pnAttr );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`bFind`

検索の色を取得する場合には TRUE を、それ以外の部分の色を取得する場合には FALSE を指定します。

`nIndex`

色を取得するインデックスを指定します。bFind が FALSE の場合、インデックスは MAX\_SMART\_COLOR より小さい値である必要があります。bFind が TRUE の場合、インデックスの 0 は検索の色、1 以上は強調表示された検索文字列の色を表します。

`pclrText`

文字色を受け取る変数へのポインターを指定します。この値は、RGB値、または次のいずれかの値になります。

| 値 | 説明 |
| --- | --- |
| DEFAULT\_COLOR | Windows システム色が使用されます。 |
| TRANSPARENT\_COLOR | 透明色です。 |

`pclrBack`

\[out\] 背景色を受け取る変数へのポインターを指定します。この値は、RGB値、または次のいずれかの値になります。

| 値 | 説明 |
| --- | --- |
| DEFAULT\_COLOR | Windows システム色が使用されます。 |
| TRANSPARENT\_COLOR | 透明色です。 |

`pnAttr`

\[out\] スタイルを受け取る変数へのポインターを指定します。この値は、次のいずれかの値になります。

| 値 | 説明 |
| --- | --- |
| SMART\_COLOR\_FONT\_NORMAL | 通常のフォントです。 |
| SMART\_COLOR\_FONT\_UNDERLINE | 下線付きフォントです。 |
| SMART\_COLOR\_FONT\_BOLD | 太字フォントです。 |
| SMART\_COLOR\_FONT\_ITALIC | 斜体フォントです。 |
| SMART\_COLOR\_FONT\_WIGGLY | 波線が付いたフォントです。 |
| SMART\_COLOR\_FONT\_DOTTED | 線の場合、点線です。 |
| SMART\_COLOR\_FONT\_THICK\_LINE | 線の場合、太線です。 |

## 戻り値

成功すると TRUE を、失敗すると FALSE を返します。

## 例

次の例では、構成の通常の文字列の色を表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	COLORREF clrText, clrBack;
	int nAttr;
	if( !Editor_GetColor( hwndView, FALSE, SMART_COLOR_NORMAL, &clrText, &clrBack, &nAttr ) )  return;
	if( clrText == DEFAULT_COLOR )  clrText = GetSysColor( COLOR_WINDOWTEXT );
	if( clrBack == DEFAULT_COLOR )  clrBack = GetSysColor( COLOR_WINDOW );
	WCHAR sz[80];
	swprintf_s( sz, L"Text: #%02X%02X%02X, Background: #%02X%02X%02X", GetRValue( clrText ), GetGValue( clrText ), GetBValue( clrText ), GetRValue( clrBack ), GetGValue( clrBack ), GetBValue( clrBack ) );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 14.4 以上で利用できます。
