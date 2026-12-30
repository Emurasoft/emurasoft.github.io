# Editor\_RearrangeColumns

CSV 列を再配置します。このインライン関数を使うか、または [EE\_REARRANGE\_COLUMNS](../message/ee_rearrange_columns)
メッセージを直接送ることができます。

```cpp
HRESULT Editor_RearrangeColumns( HWND hwnd, UINT nColumnArraySize, const int* piColumn );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nColumnArraySize`

`piColumn` パラメーターに指定する列の数を指定します。

`piColumn`

再配置する列の順番を示す整数の配列を指定します。例えば、「0, 2, 4」は、元の CSV 文書の 1番目、3番目、5番目の列を結果に含めることを示します。

## 戻り値

戻り値は HRESULT です。成功すると S\_OK (0) を返します。失敗するとエラー値を返します。高速ビューでは、編集が有効でない限り E\_NOTIMPL を返します。指定した列のいずれかを持たない行がある場合は失敗します。Version 26.5.3 以前では、失敗した時に、その行より前の行はすでに並べ替えられています。また、フィルターを使用している場合は、隠された行も変更されます。

## 例

次の例では、CSV 文書の列を、3 列目、1 列目、2 列目の順に並べ替え、ほかの列は残しません。列の番号は 0 から始まります。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const int aColumns[] = { 2, 0, 1 };
	Editor_RearrangeColumns( hwndView, _countof( aColumns ), aColumns );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

EmEditor Professional Version 22.1 以上で利用できます。
