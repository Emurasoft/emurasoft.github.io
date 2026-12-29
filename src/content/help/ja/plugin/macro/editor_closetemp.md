# Editor\_CloseTemp

一時テキストを閉じます。このインライン関数を使うか、または [EE\_EDIT\_TEMP](../message/ee_edit_temp) メッセージを直接送ることができます。

```cpp
UINT Editor_CloseTemp( HWND hwnd, UINT nEditID );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nEditID`

閉じたい一時テキストの ID を指定します。ID に 0 を指定しないでください。0 を指定すると、EmEditor は、代わりにウィンドウの最初の通常の文書を使用します。

## 戻り値

戻り値は使用しません。

## 例

次の例では、文字列を新しいタブで開き、プラグインをもう一度実行するとタブを閉じます。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	if( m_nTempID == 0 ){
		m_nTempID = Editor_EditTemp( hwndView, L"Hello", L"My Note", L"", L"Text", CODEPAGE_UTF8 );
	}
	else {
		Editor_CloseTemp( hwndView, m_nTempID );
		m_nTempID = 0;
	}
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
