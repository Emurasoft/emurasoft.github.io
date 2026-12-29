# Editor\_GetSelType

選択状態の種類を取得します。このインライン関数を使うか、または [EE\_GET\_SEL\_TYPE メッセージ](../message/ee_get_sel_type) を直接送ることができます。

```cpp
int Editor_GetSelType( HWND hwnd );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

## 戻り値

次の値の組み合わせになります。SEL\_TYPE\_NONE、SEL\_TYPE\_CHAR、SEL\_TYPE\_LINE および SEL\_TYPE\_BOX が同時に返されることはありません。SEL\_TYPE\_KEYBOARD、SEL\_TYPE\_KEEP、および SEL\_TYPE\_MULTI は、他の値と組み合わされることがあります。これらの値を除いた種類を取得するには、`(nSelType & SEL_TYPE_MASK)` を使用します。

セル選択モードでは、セルを編集していない間、選択されているセルは戻り値に反映されず、種類は何も選択されていない場合と同じになります。選択されているセルを取得するには、POS\_CELL\_LOGICAL を指定して [Editor\_GetSelStart](editor_getselstart) と [Editor\_GetSelEnd](editor_getselend) を使用してください。

| 値 | 説明 |
| --- | --- |
| SEL\_TYPE\_NONE | 選択されていません |
| SEL\_TYPE\_CHAR | 文字単位で通常に選択されています |
| SEL\_TYPE\_LINE | 行単位で選択されています |
| SEL\_TYPE\_BOX | 箱型選択されています |
| SEL\_TYPE\_KEYBOARD | キーボードで選択されています |
| SEL\_TYPE\_KEEP | カーソルを移動しても選択が保持されます |
| SEL\_TYPE\_MULTI | 複数選択が利用可能です |

## 例

次の例では、選択の種類を表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	LPCWSTR psz = L"No selection";
	switch( Editor_GetSelType( hwndView ) & SEL_TYPE_MASK ){
	case SEL_TYPE_CHAR:  psz = L"Characters";  break;
	case SEL_TYPE_LINE:  psz = L"Lines";  break;
	case SEL_TYPE_BOX:   psz = L"Vertical selection";  break;
	}
	MessageBoxW( hwndView, psz, L"My Plug-in", MB_OK );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

EmEditor Professional Version 3.00 以上で利用できます。
