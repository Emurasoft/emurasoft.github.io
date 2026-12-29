# Editor\_Numbering

カーソル位置または箱型選択に番号を挿入します。このインライン関数を使うか、または
[EE\_NUMBERING](../message/ee_numbering) メッセージを直接送ることができます。

```cpp
HRESULT Editor_Numbering( HWND hwnd, LPCWSTR pszFirst, LPCWSTR pszInc, INT64 nMaxLines, UINT nFlags );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pszFirst`

最初の行に挿入する初期値または文字を指定します。値は、`nFlags` で指定した表記で指定する必要があります。値の前後に文字列を付けることもでき、その文字列は各行に挿入されます。例えば、10 進数の場合は `Item 01:` のように指定できます。値が 0 で始まる場合は、桁数を保つように 0 が追加されます。NULL は指定できません。

`pszInc`

増加量を 10 進数で指定します。これは最初の行と 2 番目の行の値の差になります。NULL は指定できません。

`nMaxLines`

挿入する行数を指定します。0 より大きい値を指定する必要があります。箱型選択または複数選択が存在する場合、番号は選択されている行に挿入され、この値はそれ以外の目的には使用されません。

`nFlags`

次の値の組み合わせを指定することができます。

| 値 | 意味 |
| --- | --- |
| NUM\_FLAG\_CAPITAL\_LETTERS | 16 進数を大文字で挿入します。 |
| NUM\_FLAG\_SKIP\_EMPTY\_LINES | 箱型選択または複数選択を行っている場合、空行をスキップして数字を挿入するかどうかを指定します。 |
| NUM\_FLAG\_RESTART\_NUM\_EMPTY | 箱型選択または複数選択を行っている場合、空行の後、番号を最初から数え直すかどうかを指定します。 |
| NUM\_FLAG\_RESTART\_NUM\_DISCONTINUOUS | 複数選択を行っている場合、不連続行で番号を最初から数え直すかどうかを指定します。 |
| NUM\_FLAG\_DECIMAL | 番号を 10 進数で挿入します。 |
| NUM\_FLAG\_HEXADECIMAL | 番号を 16 進数で挿入します。 |
| NUM\_FLAG\_OCTAL | 番号を 8 進数で挿入します。 |
| NUM\_FLAG\_BINARY | 番号を 2 進数で挿入します。 |
| NUM\_FLAG\_OTHER | 番号の代わりに文字を挿入します。`pszFirst` で指定した文字から始まり、`pszInc` で指定する Unicode の文字コード値の増加量で連続する文字を挿入します。1 行に 1 文字のみ挿入することができます。 |

NUM\_FLAG\_DECIMAL、NUM\_FLAG\_HEXADECIMAL、NUM\_FLAG\_OCTAL、NUM\_FLAG\_BINARY、NUM\_FLAG\_OTHER は、いずれか 1 つのみ指定できます。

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
