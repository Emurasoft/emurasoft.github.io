# Editor\_AutoFill

CSV 文書に対してオートフィル、またはフラッシュ フィルを実行します。このインライン関数を使うか、または [EE\_AUTOFILL](../message/ee_autofill) メッセージを直接送ることができます。

```cpp
HRESULT Editor_AutoFill( HWND hwnd, AUTOFILL_INFO* pInfo );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pInfo`

[AUTOFILL\_INFO 構造体](../structure/autofill_info) へのポインターを指定します。

## 戻り値

戻り値は、メッセージが成功すると、次の値の組み合わせになります。戻り値が 0 の場合、オートフィルまたはフラッシュ フィルの動作を完了するためのパターンが検出できなかったことを意味します。負の値はメッセージが失敗したことを意味します。文書は CSV セル選択モードである必要があります。そうでない場合、戻り値は E\_FAIL になります。`pInfo` が NULL の場合、またはその `cbSize` メンバーが正しくない場合、戻り値は E\_INVALIDARG になります。高速ビュー モードでは、戻り値は E\_NOTIMPL になります。

| 値 | 説明 |
| --- | --- |
| S\_FILL\_COPY | ソース範囲からターゲット範囲に値をコピーし、必要に応じて繰り返します。 |
| S\_FILL\_SERIES | ソース範囲の値をターゲット範囲に連続データとして適用します。 |
| S\_FILL\_FLASH | フラッシュ フィルの動作を実行します。つまり、検出されたパターンに基づいて、ソース範囲の値をターゲット範囲に適用します。このフラグは垂直方向にのみ適用されます。 |

## 例

次の例では、CSV 文書の最初の列の 2 行目から 6 行目までに、最初のセルから始まる連続データを入力します。文書はセル選択モードである必要があります。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_Info( hwndView, EI_SET_CELL_MODE, TRUE );
	AUTOFILL_INFO ai = { 0 };
	ai.cbSize = sizeof( ai );
	ai.ptSrcCellStart = { 0, 0 };
	ai.ptSrcCellEnd = { 0, 0 };
	ai.ptDestCellStart = { 0, 1 };
	ai.ptDestCellEnd = { 0, 5 };
	ai.dwFlags = FLAG_FILL_SERIES;
	ai.nIncrement = 1;
	Editor_AutoFill( hwndView, &ai );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 17.5 以上で利用できます。
