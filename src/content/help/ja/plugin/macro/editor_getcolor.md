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

色を取得するインデックスを指定します。bFind が FALSE の場合、インデックスは MAX\_SMART\_COLOR より小さい値である必要があります。

`pclrText`

文字色が格納されるポインターを指定します。この値は、RGB値、または次のいずれかの値になります。

| 値 | 説明 |
| --- | --- |
| DEFAULT\_COLOR | Windows システム色が使用されます。 |
| TRANSPARENT\_COLOR | 透明色です。 |

`pclrBack`

\[out\] 背景色が格納されるポインターを指定します。この値は、RGB値、または次のいずれかの値になります。

| 値 | 説明 |
| --- | --- |
| DEFAULT\_COLOR | Windows システム色が使用されます。 |
| TRANSPARENT\_COLOR | 透明色です。 |

`pnAttr`

\[out\] スタイルが格納されるポインターを指定します。この値は、次のいずれかの値になります。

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

## バージョン

Version 14.4 以上で利用できます。
