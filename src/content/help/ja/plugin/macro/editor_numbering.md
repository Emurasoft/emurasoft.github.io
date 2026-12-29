# Editor\_Numbering

カーソル位置または垂直選択に番号を挿入します。このインライン関数を使うか、または
[EE\_NUMBERING](../message/ee_numbering) メッセージを直接送ることができます。

```cpp
HRESULT Editor_Numbering( HWND hwnd, LPCWSTR pszFirst, LPCWSTR pszInc, INT64 nMaxLines, UINT nFlags );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pszFirst`

最初の行に挿入する初期値または文字を指定します。

`pszInc`

増加量を 10 進数で指定します。これは最初の行と 2 番目の行の値の差になります。

`nMaxLines`

行数を 10 進数で指定します。

`nFlags`

次の値の組み合わせを指定することができます。

| 値 | 意味 |
| --- | --- |
| NUM\_FLAG\_CAPITAL\_LETTERS | 16 進数を大文字で挿入します。 |
| NUM\_FLAG\_SKIP\_EMPTY\_LINES | 箱型選択または複数選択を行っている場合、空行をスキップして数字を挿入するかどうかを指定します。 |
| NUM\_FLAG\_RESTART\_NUM\_EMPTY | 箱型選択または複数選択を行っている場合、空行の後、番号を最初から数え直すかどうかを指定します。 |
| NUM\_FLAG\_RESTART\_NUM\_DISCONTINUOUS | 複数選択を行っている場合、不連続行で番号を最初から数え直すかどうかを指定します。 |
| NUM\_FLAG\_DECIMAL | 番号を 10 進数で指定します。 |
| NUM\_FLAG\_HEXADECIMAL | 番号を 16 進数で指定します。 |
| NUM\_FLAG\_OCTAL | 番号を 8 進数で指定します。 |
| NUM\_FLAG\_BINARY | 番号を 2 進数で指定します。 |
| NUM\_FLAG\_OTHER | 番号の代わりに文字を挿入します。\[最初の行\] テキスト ボックスで指定した文字から始まり、\[増加量\] テキスト ボックスで指定する Unicode の文字コード値の増加量で連続する文字を挿入します。1 行に 1 文字のみ挿入することができます。 |

## 戻り値

戻り値は HRESULT です。成功すると S\_OK (0) を、失敗するとエラー値を返します。

## 例

次の例では、カーソル位置に、`001` から `010` までの 10 個の番号を 1 行に 1 つずつ挿入します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_Numbering( hwndView, L"001", L"1", 10, NUM_FLAG_DECIMAL );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 19.1 以上で利用できます。
