# Editor\_GetSelTextW

選択されているUnicodeテキストを取得します。このインライン関数を使うか、または
[EE\_GET\_SEL\_TEXTW メッセージ](../message/ee_get_sel_textw) を直接送ることができます。

```cpp
UINT_PTR Editor_GetSelTextW( HWND hwnd, UINT_PTR nBufferSize, LPWSTR szBuffer );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nBufferSize`

テキストを取得するバッファーのサイズを文字単位で指定します。文字列終端のヌル文字を含めます。

`szBuffer`

テキストを取得するバッファーへのポインターを指定します。バッファーには、テキスト全体が入る大きさが必要です。足りない場合、取得されるテキストは不完全になります。

## 戻り値

`nBufferSize` に 0 を指定した場合、バッファーに必要なサイズを文字単位で返します。 `nBufferSize`
が 0 以外の場合は利用されません。改行コードが LF のみの場合など、必要なサイズとして返される値は、実際に必要な大きさより大きいことがあります。テキストの長さを取得するには、[Editor\_GetSelLength](editor_getsellength) を使用するか、テキストを取得した後に `wcslen` を使用してください。何も選択されていない場合、必要なサイズは 1 になります。高速ビュー モードでは、67,108,864 文字を超えて選択されている場合、戻り値は 0 になります。

複数選択の場合は、すべての選択範囲のテキストが結合されます。[\[複数選択をコピーする時、常に改行コードを挿入する\] チェック ボックス](../../dlg/customize/edit/index)がチェックされている場合は、それぞれのテキストの後に改行が追加されます。

## 例

次の例では、選択した文字列から、両端の空白とタブを削除します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
	if( nSize <= 1 )  return;   // 何も選択されていない
	std::vector<WCHAR> buf( nSize );
	Editor_GetSelTextW( hwndView, nSize, buf.data() );
	StrTrimW( buf.data(), L" \t" );
	Editor_InsertW( hwndView, buf.data() );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。
