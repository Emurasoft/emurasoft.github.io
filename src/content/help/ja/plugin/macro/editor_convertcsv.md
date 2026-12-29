# Editor\_ConvertCsv

現在の文書のCSV形式を変換します。このインライン関数を使うか、または [EE\_CONVERT\_CSV](../message/ee_convert_csv)
メッセージを直接送ることができます。

```cpp
HRESULT Editor_ConvertCsv( HWND hwnd, int iDestMode, UINT nFlags = 0, int nSepCount = 0, const int* pcxSepWidths = NULL );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`iDestMode`

変換先の CSV フォーマットのインデックスを指定します。0 は CSV でなく固定幅列のフォーマットを意味します。1 は \[カスタマイズ\] ダイアログ ボックスの \[CSVフォーマット\] ページで定義された最初のフォーマットを意味します (既定では、カンマ区切り)。

`nFlags`

次の値の組み合わせになります。

| 値 | 意味 |
| --- | --- |
| CSV\_HALF\_WIDTH | すべて半角文字とみなします |
| CSV\_DISCARD\_UNDO | 元に戻す情報を破棄します |
| CSV\_TRUNCATE\_UNFIT | 列の幅よりも長い文字列は切り詰めます。Version 23.0 以上で利用できます。 |
| CSV\_PROMPT\_INVALID | 無効な形式が検出された場合に警告します。Version 23.0 以上で利用できます。 |

`nSepCount`

現在の文書が CSV フォーマットでない場合で、固定幅列のフォーマットを CSV 文書に変換したい場合、このパラメーターは区切りの数を指定します。この数は、`pcxSepWidths` パラメーターで指定された配列のサイズと等しい必要があります。現在の文書が CSV 文書の場合、このパラメーターは無視されます。

`pcxSepWidths`

`nSepCount` パラメーターが 0 でない場合、列幅を表現する整数の配列を指定します。

## 戻り値

戻り値は HRESULT です。成功すると S\_OK (0) を、失敗するとエラー値を返します。

高速ビュー モードでは、E\_NOTIMPL を返します。

## 例

次の例では、CSV 文書をタブ区切り (TSV) に変換します。既定の設定では、1 番目のフォーマットはカンマ区切り、2 番目はタブ区切りです。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_ConvertCsv( hwndView, 2 );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

EmEditor Professional Version 19.8 以上で利用できます。
