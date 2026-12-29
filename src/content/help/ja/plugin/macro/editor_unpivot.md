# Editor\_Unpivot

CSV データを平坦化して、列を行に変換します。このインライン関数を使うか、または [EE\_UNPIVOT](../message/ee_unpivot) メッセージを直接送ることができます。

文書のテキストは、変換結果に置き換えられます。ヘディングがオフの場合、最初の行がヘディングとして使用されます。フィルターが有効な場合、変換は行われません。

```cpp
HRESULT Editor_Unpivot( HWND hwnd, LPCWSTR pszSelect, LPCWSTR pszAttrLabel, LPCWSTR pszValueLabel, int nFooter );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pszSelect`

ピボット解除する列を選択する文字列を指定します。例: "2-5"、"3-"、"1,3,5"。このフィールドは空にすることができません。列の番号は 1 を基底とします。列のヘディングを指定することもできます。

`pszAttrLabel`

属性として作成される列のヘディングのラベルを指定します。ラベルは、MAX\_TOTAL\_LABEL (80) 文字未満である必要があります。

`pszValueLabel`

値として作成される列のヘディングのラベルを指定します。ラベルは、MAX\_TOTAL\_LABEL (80) 文字未満である必要があります。

`nFooter`

フッターの行数を指定します。フッターの領域は変換されず、文書から削除されます。

## 戻り値

失敗すると負の値を返します。

Version 26.5.3 以前では、パラメーターが正しければ、変換自体に失敗しても S\_OK を返します。

高速ビュー モードでは、E\_NOTIMPL を返します。

## 例

次の例では、表の 2 列目から 4 列目までを、`Month` と `Count` の列を持つ行に変換します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_Unpivot( hwndView, L"2-4", L"Month", L"Count", 0 );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 21.4 以上で利用できます。
