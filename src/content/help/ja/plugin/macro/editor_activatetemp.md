# Editor\_ActivateTemp

既存の一時テキストをアクティブにします。このインライン関数を使うか、または [EE\_EDIT\_TEMP](../message/ee_edit_temp) メッセージを直接送ることができます。

```cpp
UINT Editor_ActivateTemp( HWND hwnd, UINT nEditID, const POINT_PTR* pptInitialCaret = NULL );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nEditID`

アクティブ化したい一時テキストの ID を指定します。ID に 0 を指定しないでください。0 を指定すると、EmEditor は、代わりにウィンドウの最初の通常の文書を使用します。

`pptInitialCaret`

初期のカーソル位置を指定します。

## 戻り値

一時テキストが見つかると、その ID (`nEditID`) を返します。見つからないと 0 を返します。

## 例

次の例では、最初の実行時には文字列を新しいタブで開き、次からは同じタブをアクティブにします。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	if( m_nTempID != 0 && Editor_ActivateTemp( hwndView, m_nTempID ) != 0 )  return;
	m_nTempID = Editor_EditTemp( hwndView, L"Hello", L"My Note", L"", L"Text", CODEPAGE_UTF8 );
}
```

クラスに次の行を追加します。

```cpp
UINT m_nTempID = 0;
```

ID はウィンドウごとに異なるため、静的変数ではなく、クラスのメンバーにします。

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 9.00 以上で利用できます。
