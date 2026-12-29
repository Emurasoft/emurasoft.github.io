# Editor\_OutputString

アウトプット バーに文字列を追加します。このインライン関数を使うか、または
[EE\_OUTPUT\_STRINGメッセージ](../message/ee_output_string) を直接送ることができます。

```cpp
BOOL Editor_OutputString( HWND hwnd, LPCWSTR pszString, UINT flags );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pszString`

追加する文字列を指定します。アウトプット バーを開く、閉じる、またはクリアするだけの場合、このパラメーターは NULL にすることができます。

`flags`

次の値の組み合わせを指定します。

| 値 | 説明 |
| --- | --- |
| FLAG\_OPEN\_OUTPUT | アウトプット バーを開きます。 |
| FLAG\_CLOSE\_OUTPUT | アウトプット バーを閉じます。 |
| FLAG\_FOCUS\_OUTPUT | アウトプット バーにキーボード フォーカスを設定します。 |
| FLAG\_CLEAR\_OUTPUT | アウトプット バーの中身をクリアします。 |
| FLAG\_GREP\_OUTPUT | アウトプット バーの中身をファイルから検索の結果として扱います。行をダブルクリックするとそのファイルと行にジャンプします。アウトプット バーがまだ一度も開かれていない場合は、行も折り返されなくなります。この設定は、アウトプット バーをクリアするとリセットされます。 |

## 戻り値

成功すると 0 以外を返します。失敗すると 0 を返します。

## 例

次の例では、アウトプット バーに 1 行を書き込み、アウトプット バーを開きます。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[80];
	swprintf_s( sz, L"Lines: %Iu\r\n", Editor_GetLines( hwndView, POS_LOGICAL_W ) );
	Editor_OutputString( hwndView, sz, FLAG_OPEN_OUTPUT );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

EmEditor Version 7.00 以上で利用できます。
