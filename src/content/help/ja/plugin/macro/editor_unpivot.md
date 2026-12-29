# Editor\_Unpivot

CSV データを平らにして行に変換します。このインライン関数を使うか、または [EE\_UNPIVOT](../message/ee_unpivot) メッセージを直接送ることができます。

```cpp
HRESULT Editor_Unpivot( HWND hwnd, LPCWSTR pszSelect, LPCWSTR pszAttrLabel, LPCWSTR pszValueLabel, int nFooter );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pszSelect`

ピボット解除する列を選択する文字列を指定します。例: "2-5"、"3-"、"1,3,5"。このフィールドは空にすることができません。

`pszAttrLabel`

属性として作成される列のヘディングのラベルを指定します。

`pszValueLabel`

値として作成される列のヘディングのラベルを指定します。

`nFooter`

フッターの行数を指定します。フッターの領域は変換されません。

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
